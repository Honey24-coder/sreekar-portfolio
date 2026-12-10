
import { supabase } from './supabase';

const BUCKET = 'portfolio-media';

const normalize = (value = '') =>
  String(value)
    .toLowerCase()
    .replace(/[^a-z0-9]/g, '');

const getPublicUrl = (path) => {
  if (!path) return '';

  if (path.startsWith('http://') || path.startsWith('https://')) {
    return path;
  }

  return supabase.storage.from(BUCKET).getPublicUrl(path).data.publicUrl;
};

const isVideo = (item) =>
  item.media_type === 'video' ||
  item.media_type?.startsWith('video/');

const convertPhoto = (item) => {
  return getPublicUrl(item.storage_path);
};

const convertVideo = (item) => ({
  id: item.id,
  src: getPublicUrl(item.storage_path),
  title: item.title || '',
  description: item.description || '',
  thumbnail: getPublicUrl(item.thumbnail_path),
});

const matchesProject = (staticProject, databaseProject) => {
  const staticValues = [
    staticProject.id,
    staticProject.title,
    staticProject.slug,
  ]
    .filter(Boolean)
    .map(normalize);

  const databaseValues = [
    databaseProject.slug,
    databaseProject.title,
  ]
    .filter(Boolean)
    .map(normalize);

  return staticValues.some((a) =>
    databaseValues.some(
      (b) => a === b || (a.length >= 6 && b.startsWith(a)) ||
        (b.length >= 6 && a.startsWith(b))
    )
  );
};

const addProjectMedia = (project, mediaItems) => {
  if (!mediaItems.length) return project;

  const photos = mediaItems
    .filter((item) => !isVideo(item))
    .map(convertPhoto);

  const videos = mediaItems
    .filter(isVideo)
    .map(convertVideo);

  // College event pages display media through their events.
  if (
    ['college-events', 'photo-trail', 'small-events-gallery'].includes(
      project.layout
    )
  ) {
    if (!photos.length && !videos.length) return project;

    return {
      ...project,
      events: [
        ...(project.events || []),
        {
          id: 'supabase-uploads',
          title: 'NEW UPLOADS',
          name: 'NEW UPLOADS',
          photos,
          videos,
          reels: [],
        },
      ],
    };
  }

  return {
    ...project,
    photos: [...(project.photos || []), ...photos],
    videos: [...(project.videos || []), ...videos],
  };
};

const addModelContent = (project, models, mediaItems) => {
  if (!models.length) return project;

  const updatedModels = models.map((model) => {
    const modelMedia = mediaItems.filter(
      (item) => item.model_id === model.id
    );

    const modelPhotos = modelMedia
      .filter((item) => !isVideo(item))
      .map(convertPhoto);

    const modelVideos = modelMedia
      .filter(isVideo)
      .map(convertVideo);

    const matchingStaticShoot = (project.shoots || []).find(
      (shoot) =>
        normalize(shoot.id) === normalize(model.slug) ||
        normalize(shoot.id) === normalize(model.name) ||
        normalize(shoot.title) === normalize(model.name)
    );

    return {
      ...(matchingStaticShoot || {}),
      id: model.slug || model.id,
      name: model.name,
      title: model.name,
      description: model.description || matchingStaticShoot?.description || '',
      cover:
        getPublicUrl(model.cover_path) ||
        matchingStaticShoot?.cover ||
        '',
      photos: [
        ...(matchingStaticShoot?.photos || []),
        ...modelPhotos,
      ],
      videos: [
        ...(matchingStaticShoot?.videos || []),
        ...modelVideos,
      ],
    };
  });

  // Keep existing static shoots that haven't been added to Supabase.
  const remainingStaticShoots = (project.shoots || []).filter(
    (shoot) =>
      !models.some(
        (model) =>
          normalize(shoot.id) === normalize(model.slug) ||
          normalize(shoot.id) === normalize(model.name) ||
          normalize(shoot.title) === normalize(model.name)
      )
  );

  return {
    ...project,
    shoots: [...remainingStaticShoots, ...updatedModels],
  };
};

export async function loadPortfolioContent(staticProjects) {
  try {
    const [projectsResult, mediaResult, modelsResult] = await Promise.all([
      supabase.from('media_projects').select('*'),
      supabase.from('media_items').select('*').eq('is_published', true),
      supabase.from('portfolio_models').select('*').eq('is_published', true),
    ]);

    if (projectsResult.error) throw projectsResult.error;
    if (mediaResult.error) throw mediaResult.error;
    if (modelsResult.error) throw modelsResult.error;

    const databaseProjects = projectsResult.data || [];
    const mediaItems = mediaResult.data || [];
    const models = modelsResult.data || [];

    let updatedProjects = [...staticProjects];

    // Match existing portfolio projects with their Supabase records.
    databaseProjects.forEach((databaseProject) => {
      const projectIndex = updatedProjects.findIndex((project) =>
        matchesProject(project, databaseProject)
      );

      if (projectIndex === -1) {
        // Add projects created through the admin dashboard.
        updatedProjects.push({
          id: databaseProject.slug || databaseProject.id,
          slug: databaseProject.slug || '',
          title: databaseProject.title || 'NEW PROJECT',
          type: databaseProject.category || 'PHOTOGRAPHY',
          category: databaseProject.category || 'PHOTOGRAPHY',
          layout: 'default',
          description: databaseProject.description || '',
          cover:
            getPublicUrl(databaseProject.cover_path) || '',
          photos: [],
          videos: [],
          reels: [],
        });
      }
    });

    updatedProjects = updatedProjects.map((project) => {
      const databaseProject = databaseProjects.find((entry) =>
        matchesProject(project, entry)
      );

      if (!databaseProject) return project;

      const projectMedia = mediaItems.filter(
        (item) => item.project_id === databaseProject.id && !item.model_id
      );

      const projectModels = models.filter(
        (model) => model.project_id === databaseProject.id
      );

      let updatedProject = {
        ...project,
        cover:
          getPublicUrl(databaseProject.cover_path) || project.cover,
      };

      // Model & Fashion uploads are attached to individual models.
      if (project.layout === 'fashion-3d') {
        updatedProject = addModelContent(
          updatedProject,
          projectModels,
          mediaItems
        );
      }

      // Add project-level uploads to the appropriate gallery.
      updatedProject = addProjectMedia(updatedProject, projectMedia);

      return updatedProject;
    });

    return updatedProjects;
  } catch (error) {
    console.error('Could not load portfolio content from Supabase:', error);

    // Keep the existing website working if Supabase is unavailable.
    return staticProjects;
  }
}


import React, { useEffect, useState } from 'react';
import { supabase } from './lib/supabase';
import './Admin.css';

const BUCKET = 'portfolio-media';

export default function Admin() {
  const [session, setSession] = useState(null);
  const [authorized, setAuthorized] = useState(false);
  const [loading, setLoading] = useState(true);

  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');

  const [projects, setProjects] = useState([]);
  const [models, setModels] = useState([]);
  const [media, setMedia] = useState([]);
  // HOMEPAGE REELS
  const [homepageReels, setHomepageReels] = useState([]);
  const [reelFile, setReelFile] = useState(null);
  const [reelTitle, setReelTitle] = useState('');
  const [uploadingReel, setUploadingReel] = useState(false);
  const [editingReelId, setEditingReelId] = useState(null);
  const [editReelTitle, setEditReelTitle] = useState('');
  const [savingReel, setSavingReel] = useState(false);

  const [selectedProject, setSelectedProject] = useState('');
  const [selectedModel, setSelectedModel] = useState('');

  const [files, setFiles] = useState([]);
  const [title, setTitle] = useState('');
  const [description, setDescription] = useState('');

  const [newProject, setNewProject] = useState('');
  const [newSlug, setNewSlug] = useState('');
  const [newCategory, setNewCategory] = useState('PHOTOGRAPHY');

  const [modelName, setModelName] = useState('');
  const [modelSlug, setModelSlug] = useState('');
  const [modelDescription, setModelDescription] = useState('');
  const [coverFile, setCoverFile] = useState(null);

  const [uploading, setUploading] = useState(false);
  const [creatingModel, setCreatingModel] = useState(false);
  const [deletingProjectId, setDeletingProjectId] = useState(null);
  const [deletingModelId, setDeletingModelId] = useState(null);

  // PROJECT EDITING
  const [editingProjectId, setEditingProjectId] = useState(null);
  const [editProjectTitle, setEditProjectTitle] = useState('');
  const [editProjectSlug, setEditProjectSlug] = useState('');
  const [editProjectCategory, setEditProjectCategory] = useState('PHOTOGRAPHY');
  const [editProjectCover, setEditProjectCover] = useState(null);
  const [savingProject, setSavingProject] = useState(false);

  // MODEL EDITING
  const [editingModelId, setEditingModelId] = useState(null);
  const [editModelName, setEditModelName] = useState('');
  const [editModelSlug, setEditModelSlug] = useState('');
  const [editModelDescription, setEditModelDescription] = useState('');
  const [editModelCover, setEditModelCover] = useState(null);
  const [savingModel, setSavingModel] = useState(false);

  const [error, setError] = useState('');
  const [message, setMessage] = useState('');

  useEffect(() => {
    let mounted = true;

    const checkUser = async () => {
      const { data: { session } } = await supabase.auth.getSession();

      if (!mounted) return;

      if (session) {
        setSession(session);
        await verifyAdmin();
      }

      if (mounted) setLoading(false);
    };

    checkUser();

    const { data: listener } = supabase.auth.onAuthStateChange(
      (_event, session) => {
        setSession(session);

        if (!session) {
          setAuthorized(false);
          setProjects([]);
          setModels([]);
          setMedia([]);
          setHomepageReels([]);
          setSelectedProject('');
          setSelectedModel('');
          setEditingProjectId(null);
          setEditingModelId(null);
          setLoading(false);
        }
      }
    );

    return () => {
      mounted = false;
      listener.subscription.unsubscribe();
    };
  }, []);

  const verifyAdmin = async () => {
    const { data, error } = await supabase.rpc('is_portfolio_admin');

    if (error || data !== true) {
      setAuthorized(false);
      setError('This account does not have admin access.');
      return;
    }

    setAuthorized(true);
    setError('');
    await loadProjects();
    await loadHomepageReels();
  };

  const login = async (event) => {
    event.preventDefault();
    setError('');

    const { data, error } = await supabase.auth.signInWithPassword({
      email,
      password
    });

    if (error) {
      setError(error.message);
      return;
    }

    setSession(data.session);
    setLoading(true);
    await verifyAdmin();
    setLoading(false);
  };

  const logout = async () => {
    await supabase.auth.signOut();
    setAuthorized(false);
    setSession(null);
  };

  const loadProjects = async () => {
    const { data, error } = await supabase
      .from('media_projects')
      .select('*')
      .order('created_at', { ascending: false });

    if (error) {
      setError(error.message);
      return;
    }

    const projectList = data || [];
    setProjects(projectList);

    const activeProject = projectList.some(
      project => project.id === selectedProject
    )
      ? selectedProject
      : projectList[0]?.id || '';

    setSelectedProject(activeProject);

    if (activeProject) {
      await loadModels(activeProject);
    } else {
      setModels([]);
      setSelectedModel('');
    }

    await loadMedia();
  };

  const loadModels = async (projectId) => {
    if (!projectId) {
      setModels([]);
      setSelectedModel('');
      return;
    }

    const { data, error } = await supabase
      .from('portfolio_models')
      .select('*')
      .eq('project_id', projectId)
      .order('name', { ascending: true });

    if (error) {
      setError(error.message);
      return;
    }

    const modelList = data || [];
    setModels(modelList);

    if (
      selectedModel &&
      !modelList.some(model => model.id === selectedModel)
    ) {
      setSelectedModel('');
    }
  };

  const loadMedia = async () => {
    const { data, error } = await supabase
      .from('media_items')
      .select('*, media_projects(title)')
      .order('created_at', { ascending: false });

    if (error) {
      setError(error.message);
      return;
    }

    setMedia(data || []);
  };

  // LOAD HOMEPAGE REELS
  const loadHomepageReels = async () => {
    const { data, error } = await supabase
      .from('homepage_reels')
      .select('*')
      .order('created_at', { ascending: false });

    if (error) {
      setError(error.message);
      return;
    }

    setHomepageReels(data || []);
  };

  const handleProjectChange = async (projectId) => {
    setSelectedProject(projectId);
    setSelectedModel('');
    setEditingModelId(null);
    setError('');
    setMessage('');
    await loadModels(projectId);
  };

  // CREATE PROJECT
  const createProject = async (event) => {
    event.preventDefault();
    setError('');
    setMessage('');

    const slug = newSlug.trim().toLowerCase();

    const { data, error } = await supabase
      .from('media_projects')
      .insert({
        title: newProject.trim(),
        slug,
        category: newCategory,
        is_published: true
      })
      .select()
      .single();

    if (error) {
      setError(error.message);
      return;
    }

    setNewProject('');
    setNewSlug('');

    await loadProjects();

    if (data?.id) {
      setSelectedProject(data.id);
      setSelectedModel('');
      await loadModels(data.id);
    }

    setMessage('Project created successfully!');
  };

  // START EDITING A PROJECT
  const startEditProject = (project) => {
    setEditingProjectId(project.id);
    setEditProjectTitle(project.title || '');
    setEditProjectSlug(project.slug || '');
    setEditProjectCategory(project.category || 'PHOTOGRAPHY');
    setEditProjectCover(null);
    setError('');
    setMessage('');
  };

  // CANCEL PROJECT EDITING
  const cancelEditProject = () => {
    setEditingProjectId(null);
    setEditProjectTitle('');
    setEditProjectSlug('');
    setEditProjectCategory('PHOTOGRAPHY');
    setEditProjectCover(null);
  };

  // SAVE PROJECT CHANGES
  const updateProject = async (event) => {
    event.preventDefault();

    if (!editingProjectId) return;

    if (!editProjectTitle.trim() || !editProjectSlug.trim()) {
      setError('Project name and slug are required.');
      return;
    }

    setSavingProject(true);
    setError('');
    setMessage('');

    let newCoverPath = null;
    let databaseUpdated = false;

    try {
      const currentProject = projects.find(
        project => project.id === editingProjectId
      );

      if (!currentProject) {
        throw new Error('Project not found. Please refresh the page.');
      }

      if (editProjectCover) {
        const safeName = editProjectCover.name.replace(
          /[^a-zA-Z0-9._-]/g,
          '-'
        );

        newCoverPath =
          `projects/${editingProjectId}/${crypto.randomUUID()}-${safeName}`;

        const { error: uploadError } = await supabase.storage
          .from(BUCKET)
          .upload(newCoverPath, editProjectCover, { upsert: false });

        if (uploadError) throw uploadError;
      }

      const updates = {
        title: editProjectTitle.trim(),
        slug: editProjectSlug.trim().toLowerCase(),
        category: editProjectCategory
      };

      if (newCoverPath) {
        updates.cover_path = newCoverPath;
      }

      const { error: updateError } = await supabase
        .from('media_projects')
        .update(updates)
        .eq('id', editingProjectId);

      if (updateError) throw updateError;

      databaseUpdated = true;

      if (newCoverPath && currentProject.cover_path) {
        const oldPath = currentProject.cover_path;

        if (
          !oldPath.startsWith('http://') &&
          !oldPath.startsWith('https://')
        ) {
          const { error: removeError } = await supabase.storage
            .from(BUCKET)
            .remove([oldPath]);

          if (removeError) {
            console.error('Old project cover cleanup failed:', removeError.message);
          }
        }
      }

      cancelEditProject();
      await loadProjects();

      setMessage('Project updated successfully!');
    } catch (err) {
      if (newCoverPath && !databaseUpdated) {
        await supabase.storage.from(BUCKET).remove([newCoverPath]);
      }

      setError(err.message || 'Could not update project.');
    } finally {
      setSavingProject(false);
    }
  };

  // DELETE A COMPLETE PROJECT AND ITS RELATED FILES
  const deleteProject = async (project) => {
    const confirmed = window.confirm(
      `Are you sure you want to permanently delete "${project.title}"?\n\nThis will delete its uploaded media, models, events and stored files. This cannot be undone.`
    );

    if (!confirmed) return;

    setDeletingProjectId(project.id);
    setError('');
    setMessage('');

    try {
      const { data: mediaItems, error: mediaError } = await supabase
        .from('media_items')
        .select('storage_path')
        .eq('project_id', project.id);

      if (mediaError) throw mediaError;

      const { data: projectModels, error: modelsError } = await supabase
        .from('portfolio_models')
        .select('cover_path')
        .eq('project_id', project.id);

      if (modelsError) throw modelsError;

      const { data: projectEvents, error: eventsError } = await supabase
        .from('portfolio_events')
        .select('cover_path')
        .eq('project_id', project.id);

      if (eventsError) throw eventsError;

      const paths = [
        project.cover_path,
        ...(mediaItems || []).map(item => item.storage_path),
        ...(projectModels || []).map(model => model.cover_path),
        ...(projectEvents || []).map(event => event.cover_path)
      ].filter(path =>
        path &&
        !path.startsWith('http://') &&
        !path.startsWith('https://')
      );

      const uniquePaths = [...new Set(paths)];

      for (let i = 0; i < uniquePaths.length; i += 100) {
        const batch = uniquePaths.slice(i, i + 100);

        const { error: storageError } = await supabase.storage
          .from(BUCKET)
          .remove(batch);

        if (storageError) throw storageError;
      }

      const { error: deleteMediaError } = await supabase
        .from('media_items')
        .delete()
        .eq('project_id', project.id);

      if (deleteMediaError) throw deleteMediaError;

      const { error: deleteModelsError } = await supabase
        .from('portfolio_models')
        .delete()
        .eq('project_id', project.id);

      if (deleteModelsError) throw deleteModelsError;

      const { error: deleteEventsError } = await supabase
        .from('portfolio_events')
        .delete()
        .eq('project_id', project.id);

      if (deleteEventsError) throw deleteEventsError;

      const { error: deleteProjectError } = await supabase
        .from('media_projects')
        .delete()
        .eq('id', project.id);

      if (deleteProjectError) throw deleteProjectError;

      if (editingProjectId === project.id) {
        cancelEditProject();
      }

      setSelectedProject('');
      setSelectedModel('');
      setModels([]);
      setEditingModelId(null);

      await loadProjects();

      setMessage(`"${project.title}" deleted successfully!`);
    } catch (err) {
      setError(err.message || 'Could not delete project.');
    } finally {
      setDeletingProjectId(null);
    }
  };

  // DELETE AN INDIVIDUAL MODEL AND ITS MEDIA
  const deleteModel = async (model) => {
    const confirmed = window.confirm(
      `Permanently delete "${model.name}"?\n\nThis will delete this model, its uploaded photos/videos and cover photo.`
    );

    if (!confirmed) return;

    setDeletingModelId(model.id);
    setError('');
    setMessage('');

    try {
      const { data: modelMedia, error: mediaError } = await supabase
        .from('media_items')
        .select('storage_path')
        .eq('model_id', model.id);

      if (mediaError) throw mediaError;

      const paths = [
        model.cover_path,
        ...(modelMedia || []).map(item => item.storage_path)
      ].filter(path =>
        path &&
        !path.startsWith('http://') &&
        !path.startsWith('https://')
      );

      const uniquePaths = [...new Set(paths)];

      for (let i = 0; i < uniquePaths.length; i += 100) {
        const batch = uniquePaths.slice(i, i + 100);

        const { error: storageError } = await supabase.storage
          .from(BUCKET)
          .remove(batch);

        if (storageError) throw storageError;
      }

      const { error: deleteMediaError } = await supabase
        .from('media_items')
        .delete()
        .eq('model_id', model.id);

      if (deleteMediaError) throw deleteMediaError;

      const { error: deleteModelError } = await supabase
        .from('portfolio_models')
        .delete()
        .eq('id', model.id);

      if (deleteModelError) throw deleteModelError;

      if (selectedModel === model.id) {
        setSelectedModel('');
      }

      if (editingModelId === model.id) {
        cancelEditModel();
      }

      await loadModels(selectedProject);
      await loadMedia();

      setMessage(`"${model.name}" deleted successfully!`);
    } catch (err) {
      setError(err.message || 'Could not delete model.');
    } finally {
      setDeletingModelId(null);
    }
  };

  // START EDITING A MODEL
  const startEditModel = (model) => {
    setEditingModelId(model.id);
    setEditModelName(model.name || '');
    setEditModelSlug(model.slug || '');
    setEditModelDescription(model.description || '');
    setEditModelCover(null);
    setError('');
    setMessage('');
  };

  // CANCEL MODEL EDITING
  const cancelEditModel = () => {
    setEditingModelId(null);
    setEditModelName('');
    setEditModelSlug('');
    setEditModelDescription('');
    setEditModelCover(null);
  };

  // SAVE MODEL CHANGES
  const updateModel = async (event) => {
    event.preventDefault();

    if (!editingModelId) return;

    if (!editModelName.trim() || !editModelSlug.trim()) {
      setError('Model name and slug are required.');
      return;
    }

    setSavingModel(true);
    setError('');
    setMessage('');

    let newCoverPath = null;
    let databaseUpdated = false;

    try {
      const currentModel = models.find(
        model => model.id === editingModelId
      );

      if (!currentModel) {
        throw new Error('Model not found. Please refresh the page.');
      }

      if (editModelCover) {
        const safeName = editModelCover.name.replace(
          /[^a-zA-Z0-9._-]/g,
          '-'
        );

        newCoverPath =
          `models/${selectedProject}/${crypto.randomUUID()}-${safeName}`;

        const { error: uploadError } = await supabase.storage
          .from(BUCKET)
          .upload(newCoverPath, editModelCover, { upsert: false });

        if (uploadError) throw uploadError;
      }

      const updates = {
        name: editModelName.trim(),
        slug: editModelSlug.trim().toLowerCase(),
        description: editModelDescription.trim()
      };

      if (newCoverPath) {
        updates.cover_path = newCoverPath;
      }

      const { error: updateError } = await supabase
        .from('portfolio_models')
        .update(updates)
        .eq('id', editingModelId);

      if (updateError) throw updateError;

      databaseUpdated = true;

      if (newCoverPath && currentModel.cover_path) {
        const oldPath = currentModel.cover_path;

        if (
          !oldPath.startsWith('http://') &&
          !oldPath.startsWith('https://')
        ) {
          const { error: removeError } = await supabase.storage
            .from(BUCKET)
            .remove([oldPath]);

          if (removeError) {
            console.error('Old model cover cleanup failed:', removeError.message);
          }
        }
      }

      cancelEditModel();
      await loadModels(selectedProject);
      await loadMedia();

      setMessage('Model updated successfully!');
    } catch (err) {
      if (newCoverPath && !databaseUpdated) {
        await supabase.storage.from(BUCKET).remove([newCoverPath]);
      }

      setError(err.message || 'Could not update model.');
    } finally {
      setSavingModel(false);
    }
  };

  // CREATE A NEW MODEL
  const createModel = async (event) => {
    event.preventDefault();

    if (!selectedProject) {
      setError('Choose a project before creating a model.');
      return;
    }

    if (!coverFile) {
      setError('Please choose a cover photo for this model.');
      return;
    }

    setCreatingModel(true);
    setError('');
    setMessage('');

    let uploadedPath = null;

    try {
      const safeName = coverFile.name.replace(/[^a-zA-Z0-9._-]/g, '-');

      uploadedPath =
        `models/${selectedProject}/${crypto.randomUUID()}-${safeName}`;

      const { error: uploadError } = await supabase.storage
        .from(BUCKET)
        .upload(uploadedPath, coverFile, { upsert: false });

      if (uploadError) throw uploadError;

      const { data, error: insertError } = await supabase
        .from('portfolio_models')
        .insert({
          project_id: selectedProject,
          name: modelName.trim(),
          slug: modelSlug.trim().toLowerCase(),
          description: modelDescription.trim(),
          cover_path: uploadedPath
        })
        .select()
        .single();

      if (insertError) throw insertError;

      setModelName('');
      setModelSlug('');
      setModelDescription('');
      setCoverFile(null);

      const coverInput = document.getElementById('model-cover-file');
      if (coverInput) coverInput.value = '';

      await loadModels(selectedProject);

      if (data?.id) setSelectedModel(data.id);

      setMessage('Model and cover photo created successfully!');
    } catch (err) {
      if (uploadedPath) {
        await supabase.storage.from(BUCKET).remove([uploadedPath]);
      }

      setError(err.message || 'Could not create model.');
    } finally {
      setCreatingModel(false);
    }
  };

  // UPLOAD PHOTOS AND VIDEOS
  const uploadMedia = async (event) => {
    event.preventDefault();

    if (!selectedProject || !files.length) {
      setError('Choose a project and at least one file.');
      return;
    }

    setUploading(true);
    setError('');
    setMessage('');

    try {
      for (const file of files) {
        const safeName = file.name.replace(/[^a-zA-Z0-9._-]/g, '-');
        const path = `${selectedProject}/${crypto.randomUUID()}-${safeName}`;

        const { error: uploadError } = await supabase.storage
          .from(BUCKET)
          .upload(path, file, { upsert: false });

        if (uploadError) throw uploadError;

        const { error: insertError } = await supabase
          .from('media_items')
          .insert({
            project_id: selectedProject,
            model_id: selectedModel || null,
            media_type: file.type.startsWith('video/') ? 'video' : 'image',
            storage_path: path,
            title: title.trim(),
            description: description.trim(),
            is_published: true
          });

        if (insertError) {
          await supabase.storage.from(BUCKET).remove([path]);
          throw insertError;
        }
      }

      setFiles([]);
      setTitle('');
      setDescription('');

      const fileInput = document.getElementById('media-files');
      if (fileInput) fileInput.value = '';

      await loadMedia();
      setMessage('Media uploaded successfully!');
    } catch (err) {
      setError(err.message || 'Upload failed.');
    } finally {
      setUploading(false);
    }
  };

  // DELETE ONE MEDIA ITEM
  const deleteMedia = async (item) => {
    if (!window.confirm('Delete this media permanently?')) return;

    setError('');
    setMessage('');

    const { error: storageError } = await supabase.storage
      .from(BUCKET)
      .remove([item.storage_path]);

    if (storageError) {
      setError(storageError.message);
      return;
    }

    const { error } = await supabase
      .from('media_items')
      .delete()
      .eq('id', item.id);

    if (error) {
      setError(error.message);
      return;
    }

    await loadMedia();
    setMessage('Media deleted.');
  };

  // PUBLISH / UNPUBLISH MEDIA
  const togglePublish = async (item) => {
    const { error } = await supabase
      .from('media_items')
      .update({ is_published: !item.is_published })
      .eq('id', item.id);

    if (error) {
      setError(error.message);
      return;
    }

    await loadMedia();
    setMessage('Publishing status updated.');
  };

  // UPLOAD A HOMEPAGE REEL (INDEPENDENT OF PROJECTS)
  const uploadHomepageReel = async (event) => {
    event.preventDefault();
    setError('');
    setMessage('');

    if (!reelFile) {
      setError('Please choose a video to upload.');
      return;
    }

    if (!reelFile.type.startsWith('video/')) {
      setError('Please choose a video file.');
      return;
    }

    setUploadingReel(true);
    let uploadedPath = null;
    let databaseInserted = false;

    try {
      const safeName = reelFile.name.replace(/[^a-zA-Z0-9._-]/g, '-');
      uploadedPath = `homepage-reels/${crypto.randomUUID()}-${safeName}`;

      const { error: uploadError } = await supabase.storage
        .from(BUCKET)
        .upload(uploadedPath, reelFile, {
          upsert: false,
          contentType: reelFile.type,
        });

      if (uploadError) throw uploadError;

      const fallbackTitle = reelFile.name.replace(/\.[^/.]+$/, '');
      const { error: insertError } = await supabase
        .from('homepage_reels')
        .insert({
          title: reelTitle.trim() || fallbackTitle,
          storage_path: uploadedPath,
          is_published: true,
        });

      if (insertError) throw insertError;

      databaseInserted = true;
      setReelFile(null);
      setReelTitle('');

      const fileInput = document.getElementById('homepage-reel-file');
      if (fileInput) fileInput.value = '';

      await loadHomepageReels();
      setMessage('Homepage reel uploaded and published successfully!');
    } catch (err) {
      if (uploadedPath && !databaseInserted) {
        await supabase.storage.from(BUCKET).remove([uploadedPath]);
      }
      setError(err.message || 'Could not upload homepage reel.');
    } finally {
      setUploadingReel(false);
    }
  };

  // PUBLISH / UNPUBLISH A HOMEPAGE REEL
  const toggleHomepageReelPublish = async (reel) => {
    setError('');
    setMessage('');

    const { error } = await supabase
      .from('homepage_reels')
      .update({ is_published: !reel.is_published })
      .eq('id', reel.id);

    if (error) {
      setError(error.message);
      return;
    }

    await loadHomepageReels();
    setMessage('Homepage reel publishing status updated.');
  };

  // EDIT A HOMEPAGE REEL TITLE
  const startEditHomepageReel = (reel) => {
    setEditingReelId(reel.id);
    setEditReelTitle(reel.title || '');
    setError('');
    setMessage('');
  };

  const cancelEditHomepageReel = () => {
    setEditingReelId(null);
    setEditReelTitle('');
  };

  const updateHomepageReel = async (event, reelId) => {
    event.preventDefault();
    if (!editReelTitle.trim()) {
      setError('Reel title cannot be empty.');
      return;
    }

    setSavingReel(true);
    setError('');
    setMessage('');

    const { error } = await supabase
      .from('homepage_reels')
      .update({ title: editReelTitle.trim() })
      .eq('id', reelId);

    if (error) {
      setError(error.message);
    } else {
      cancelEditHomepageReel();
      await loadHomepageReels();
      setMessage('Homepage reel title updated successfully.');
    }

    setSavingReel(false);
  };

  // DELETE A HOMEPAGE REEL AND ITS STORED VIDEO
  const deleteHomepageReel = async (reel) => {
    if (!window.confirm(`Permanently delete "${reel.title}" from homepage reels?`)) {
      return;
    }

    setError('');
    setMessage('');

    try {
      if (
        reel.storage_path &&
        !reel.storage_path.startsWith('http://') &&
        !reel.storage_path.startsWith('https://')
      ) {
        const { error: storageError } = await supabase.storage
          .from(BUCKET)
          .remove([reel.storage_path]);

        if (storageError) throw storageError;
      }

      const { error: deleteError } = await supabase
        .from('homepage_reels')
        .delete()
        .eq('id', reel.id);

      if (deleteError) throw deleteError;

      await loadHomepageReels();
      setMessage('Homepage reel deleted successfully.');
    } catch (err) {
      setError(err.message || 'Could not delete homepage reel.');
    }
  };

  const publicUrl = (path) =>
    path?.startsWith('http://') || path?.startsWith('https://')
      ? path
      : supabase.storage.from(BUCKET).getPublicUrl(path).data.publicUrl;

  if (loading) {
    return <div className="admin-loading">LOADING ADMIN...</div>;
  }

  if (!session || !authorized) {
    return (
      <main className="admin-login">
        <form className="admin-login-card" onSubmit={login}>
          <span className="admin-mark">SR® / PRIVATE ACCESS</span>
          <p className="admin-eyebrow">CONTENT MANAGEMENT</p>
          <h1>Welcome<br /><em>back.</em></h1>

          <label>Email address</label>
          <input
            type="email"
            value={email}
            onChange={e => setEmail(e.target.value)}
            placeholder="Your admin email"
            required
          />

          <label>Password</label>
          <input
            type="password"
            value={password}
            onChange={e => setPassword(e.target.value)}
            placeholder="Your password"
            required
          />

          {error && <p className="admin-error">{error}</p>}

          <button type="submit">SIGN IN ↗</button>
          <a href="/" className="admin-back">← BACK TO PORTFOLIO</a>
        </form>
      </main>
    );
  }

  const selectedMedia = media.filter(
    item => item.project_id === selectedProject
  );

  return (
    <main className="admin-dashboard">
      <header className="admin-header">
        <div>
          <span className="admin-mark">SR® / CONTROL ROOM</span>
          <h1>Media <em>Manager.</em></h1>
        </div>

        <div className="admin-header-actions">
          <a href="/" target="_blank" rel="noreferrer">VIEW WEBSITE ↗</a>
          <button onClick={logout}>LOG OUT</button>
        </div>
      </header>

      {error && <p className="admin-error">{error}</p>}
      {message && <p className="admin-success">{message}</p>}

      <section className="admin-stats">
        <div><span>PROJECTS</span><strong>{projects.length}</strong></div>
        <div><span>TOTAL MEDIA</span><strong>{media.length}</strong></div>
        <div><span>PUBLISHED</span><strong>{media.filter(m => m.is_published).length}</strong></div>
        <div><span>MODELS</span><strong>{models.length}</strong></div>
      </section>

      {/* HOMEPAGE REELS */}
      <section className="admin-section">
        <p className="admin-eyebrow">00 / HOMEPAGE REELS</p>
        <h2>Featured <em>motion.</em></h2>
        <p className="admin-empty">
          These videos appear in the homepage Reels section and are managed separately
          from project collections.
        </p>

        <form className="admin-upload-form" onSubmit={uploadHomepageReel}>
          <label>Reel title (optional)</label>
          <input
            value={reelTitle}
            onChange={e => setReelTitle(e.target.value)}
            placeholder="e.g. Behind the scenes"
          />

          <label>Choose video</label>
          <input
            id="homepage-reel-file"
            type="file"
            accept="video/*"
            onChange={e => setReelFile(e.target.files?.[0] || null)}
            required
          />

          {reelFile && (
            <p className="admin-file-count">
              Selected: {reelFile.name}
            </p>
          )}

          <button type="submit" disabled={uploadingReel || !reelFile}>
            {uploadingReel ? 'UPLOADING REEL...' : 'UPLOAD HOMEPAGE REEL ↗'}
          </button>
        </form>

        <h2 style={{ marginTop: '35px' }}>Manage <em>featured reels.</em></h2>
        <div className="admin-media-grid">
          {homepageReels.map(reel => (
            <article className="admin-media-card" key={reel.id}>
              <video
                src={publicUrl(reel.storage_path)}
                controls
                preload="metadata"
              />

              <div className="admin-media-info">
                {editingReelId === reel.id ? (
                  <form
                    className="admin-upload-form"
                    onSubmit={event => updateHomepageReel(event, reel.id)}
                    style={{ marginBottom: '12px' }}
                  >
                    <label>Edit reel title</label>
                    <input
                      value={editReelTitle}
                      onChange={e => setEditReelTitle(e.target.value)}
                      required
                      autoFocus
                    />
                    <div style={{ display: 'flex', gap: '10px', flexWrap: 'wrap' }}>
                      <button type="submit" disabled={savingReel}>
                        {savingReel ? 'SAVING...' : 'SAVE TITLE'}
                      </button>
                      <button
                        type="button"
                        onClick={cancelEditHomepageReel}
                        disabled={savingReel}
                      >
                        CANCEL
                      </button>
                    </div>
                  </form>
                ) : (
                  <strong>{reel.title}</strong>
                )}
                <p>{reel.is_published ? 'PUBLISHED ON HOMEPAGE' : 'DRAFT / HIDDEN'}</p>
                <span>{new Date(reel.created_at).toLocaleDateString()}</span>

                <div style={{
                  display: 'flex',
                  gap: '10px',
                  flexWrap: 'wrap',
                  marginTop: '12px'
                }}>
                  <button
                    type="button"
                    onClick={() => startEditHomepageReel(reel)}
                    disabled={savingReel}
                  >
                    EDIT TITLE
                  </button>

                  <button
                    type="button"
                    onClick={() => toggleHomepageReelPublish(reel)}
                  >
                    {reel.is_published ? 'UNPUBLISH' : 'PUBLISH'}
                  </button>

                  <button
                    type="button"
                    onClick={() => deleteHomepageReel(reel)}
                  >
                    DELETE
                  </button>
                </div>
              </div>
            </article>
          ))}
        </div>

        {!homepageReels.length && (
          <p className="admin-empty">No homepage reels uploaded yet.</p>
        )}
      </section>

      {/* PROJECT COLLECTIONS */}
      <section className="admin-section">
        <p className="admin-eyebrow">01 / PROJECT COLLECTIONS</p>
        <h2>Create a <em>project.</em></h2>

        <form className="admin-project-form" onSubmit={createProject}>
          <input
            value={newProject}
            onChange={e => {
              setNewProject(e.target.value);
              setNewSlug(
                e.target.value.toLowerCase().trim()
                  .replace(/[^a-z0-9]+/g, '-')
                  .replace(/^-|-$/g, '')
              );
            }}
            placeholder="Project name — e.g. Manipal Events"
            required
          />

          <select
            value={newCategory}
            onChange={e => setNewCategory(e.target.value)}
          >
            <option>PHOTOGRAPHY</option>
            <option>CINEMATOGRAPHY</option>
            <option>FILM</option>
          </select>

          <input
            value={newSlug}
            onChange={e => setNewSlug(e.target.value)}
            placeholder="project-url-slug"
            required
          />

          <button type="submit">CREATE PROJECT +</button>
        </form>

        {/* EDIT PROJECT FORM */}
        {editingProjectId && (
          <form
            className="admin-upload-form"
            onSubmit={updateProject}
            style={{ marginTop: '30px', marginBottom: '30px' }}
          >
            <h3>Edit project details</h3>

            <label>Project name</label>
            <input
              value={editProjectTitle}
              onChange={e => setEditProjectTitle(e.target.value)}
              required
            />

            <label>Project URL slug</label>
            <input
              value={editProjectSlug}
              onChange={e => setEditProjectSlug(e.target.value)}
              required
            />

            <label>Project category</label>
            <select
              value={editProjectCategory}
              onChange={e => setEditProjectCategory(e.target.value)}
            >
              <option>PHOTOGRAPHY</option>
              <option>CINEMATOGRAPHY</option>
              <option>FILM</option>
            </select>

            <label>Replace project cover photo (optional)</label>
            <input
              type="file"
              accept="image/*"
              onChange={e => setEditProjectCover(e.target.files?.[0] || null)}
            />

            <button type="submit" disabled={savingProject}>
              {savingProject ? 'SAVING...' : 'SAVE PROJECT CHANGES'}
            </button>

            <button
              type="button"
              onClick={cancelEditProject}
              disabled={savingProject}
            >
              CANCEL
            </button>
          </form>
        )}

        <h2 style={{ marginTop: '35px' }}>Your <em>projects.</em></h2>

        <div className="admin-media-grid">
          {projects.map(project => (
            <article className="admin-media-card" key={project.id}>
              {project.cover_path && (
                <img
                  src={publicUrl(project.cover_path)}
                  alt={project.title}
                />
              )}

              <div className="admin-media-info">
                <strong>{project.title}</strong>
                <p>{project.category || 'PROJECT'}</p>
                <span>{project.slug}</span>

                <div style={{
                  display: 'flex',
                  gap: '10px',
                  flexWrap: 'wrap',
                  marginTop: '12px'
                }}>
                  <button
                    type="button"
                    onClick={() => handleProjectChange(project.id)}
                  >
                    SELECT
                  </button>

                  <button
                    type="button"
                    onClick={() => startEditProject(project)}
                    disabled={
                      savingProject ||
                      deletingProjectId === project.id
                    }
                  >
                    EDIT PROJECT
                  </button>

                  <button
                    type="button"
                    onClick={() => deleteProject(project)}
                    disabled={deletingProjectId === project.id || savingProject}
                  >
                    {deletingProjectId === project.id
                      ? 'DELETING...'
                      : 'DELETE PROJECT'}
                  </button>
                </div>
              </div>
            </article>
          ))}
        </div>

        {!projects.length && (
          <p className="admin-empty">No projects created yet.</p>
        )}
      </section>

      {/* MODEL COLLECTIONS */}
      <section className="admin-section">
        <p className="admin-eyebrow">02 / MODEL COLLECTIONS</p>
        <h2>Add a new <em>model.</em></h2>

        <label>Choose the project</label>
        <select
          value={selectedProject}
          onChange={e => handleProjectChange(e.target.value)}
          required
        >
          <option value="">Select a project</option>
          {projects.map(project => (
            <option key={project.id} value={project.id}>
              {project.title}
            </option>
          ))}
        </select>

        <form className="admin-upload-form" onSubmit={createModel}>
          <label>Model name</label>
          <input
            value={modelName}
            onChange={e => {
              setModelName(e.target.value);
              setModelSlug(
                e.target.value.toLowerCase().trim()
                  .replace(/[^a-z0-9]+/g, '-')
                  .replace(/^-|-$/g, '')
              );
            }}
            placeholder="e.g. Model Name"
            required
          />

          <label>Model URL slug</label>
          <input
            value={modelSlug}
            onChange={e => setModelSlug(e.target.value)}
            placeholder="model-name"
            required
          />

          <label>Model description</label>
          <textarea
            value={modelDescription}
            onChange={e => setModelDescription(e.target.value)}
            placeholder="Write a description about this model or shoot..."
            rows="4"
          />

          <label>Model cover photo</label>
          <input
            id="model-cover-file"
            type="file"
            accept="image/*"
            onChange={e => setCoverFile(e.target.files?.[0] || null)}
            required
          />

          <button
            type="submit"
            disabled={creatingModel || !selectedProject || !coverFile}
          >
            {creatingModel ? 'CREATING MODEL...' : 'CREATE MODEL +'}
          </button>
        </form>

        {/* EDIT MODEL FORM */}
        {editingModelId && (
          <form
            className="admin-upload-form"
            onSubmit={updateModel}
            style={{ marginTop: '30px', marginBottom: '30px' }}
          >
            <h3>Edit model details</h3>

            <label>Model name</label>
            <input
              value={editModelName}
              onChange={e => setEditModelName(e.target.value)}
              required
            />

            <label>Model URL slug</label>
            <input
              value={editModelSlug}
              onChange={e => setEditModelSlug(e.target.value)}
              required
            />

            <label>Model description</label>
            <textarea
              value={editModelDescription}
              onChange={e => setEditModelDescription(e.target.value)}
              rows="4"
            />

            <label>Replace cover photo (optional)</label>
            <input
              type="file"
              accept="image/*"
              onChange={e => setEditModelCover(e.target.files?.[0] || null)}
            />

            <button type="submit" disabled={savingModel}>
              {savingModel ? 'SAVING...' : 'SAVE CHANGES'}
            </button>

            <button
              type="button"
              onClick={cancelEditModel}
              disabled={savingModel}
            >
              CANCEL
            </button>
          </form>
        )}

        {/* MODEL CARDS */}
        <div className="admin-model-grid">
          {models.map(model => (
            <article className="admin-media-card" key={model.id}>
              {model.cover_path && (
                <img
                  src={publicUrl(model.cover_path)}
                  alt={model.name}
                />
              )}

              <div className="admin-media-info">
                <strong>{model.name}</strong>
                <p>{model.description}</p>
                <span>{model.slug}</span>

                <div style={{
                  display: 'flex',
                  gap: '10px',
                  flexWrap: 'wrap',
                  marginTop: '12px'
                }}>
                  <button
                    type="button"
                    onClick={() => startEditModel(model)}
                    disabled={savingModel || deletingModelId === model.id}
                  >
                    EDIT MODEL
                  </button>

                  <button
                    type="button"
                    onClick={() => deleteModel(model)}
                    disabled={deletingModelId === model.id || savingModel}
                  >
                    {deletingModelId === model.id
                      ? 'DELETING...'
                      : 'DELETE MODEL'}
                  </button>
                </div>
              </div>
            </article>
          ))}
        </div>

        {!models.length && (
          <p className="admin-empty">No models in this project yet.</p>
        )}
      </section>

      {/* UPLOAD NEW CONTENT */}
      <section className="admin-section">
        <p className="admin-eyebrow">03 / UPLOAD NEW CONTENT</p>
        <h2>Add to the <em>archive.</em></h2>

        <form className="admin-upload-form" onSubmit={uploadMedia}>
          <label>Choose project</label>
          <select
            value={selectedProject}
            onChange={e => handleProjectChange(e.target.value)}
            required
          >
            <option value="">Select a project</option>
            {projects.map(project => (
              <option key={project.id} value={project.id}>
                {project.title}
              </option>
            ))}
          </select>

          <label>Attach to a model (optional)</label>
          <select
            value={selectedModel}
            onChange={e => setSelectedModel(e.target.value)}
          >
            <option value="">General project media</option>
            {models.map(model => (
              <option key={model.id} value={model.id}>
                {model.name}
              </option>
            ))}
          </select>

          <label>Photos and reels</label>
          <input
            id="media-files"
            type="file"
            accept="image/*,video/*"
            multiple
            onChange={e => setFiles(Array.from(e.target.files || []))}
            required
          />

          <p className="admin-file-count">
            {files.length} file(s) selected
          </p>

          <label>Title (optional)</label>
          <input
            value={title}
            onChange={e => setTitle(e.target.value)}
            placeholder="e.g. Fashion Editorial Shoot"
          />

          <label>Description</label>
          <textarea
            value={description}
            onChange={e => setDescription(e.target.value)}
            placeholder="Write about this shoot, event or reel..."
            rows="4"
          />

          <button type="submit" disabled={uploading || !files.length}>
            {uploading ? 'UPLOADING...' : 'UPLOAD & PUBLISH ↗'}
          </button>
        </form>
      </section>

      {/* MEDIA LIBRARY */}
      <section className="admin-section">
        <p className="admin-eyebrow">04 / YOUR MEDIA LIBRARY</p>
        <h2>Manage the <em>archive.</em></h2>

        <select
          value={selectedProject}
          onChange={e => handleProjectChange(e.target.value)}
        >
          <option value="">Choose project</option>
          {projects.map(project => (
            <option key={project.id} value={project.id}>
              {project.title}
            </option>
          ))}
        </select>

        <div className="admin-media-grid">
          {selectedMedia.map(item => (
            <article className="admin-media-card" key={item.id}>
              {item.media_type === 'video' ? (
                <video src={publicUrl(item.storage_path)} controls />
              ) : (
                <img
                  src={publicUrl(item.storage_path)}
                  alt={item.title || 'Portfolio media'}
                />
              )}

              <div className="admin-media-info">
                <strong>
                  {item.title || (
                    item.media_type === 'video'
                      ? 'Video / Reel'
                      : 'Photograph'
                  )}
                </strong>

                <p>{item.description}</p>

                <span>
                  {item.is_published ? 'PUBLISHED' : 'DRAFT'}
                </span>

                <div>
                  <button onClick={() => togglePublish(item)}>
                    {item.is_published ? 'UNPUBLISH' : 'PUBLISH'}
                  </button>

                  <button onClick={() => deleteMedia(item)}>
                    DELETE
                  </button>
                </div>
              </div>
            </article>
          ))}
        </div>

        {!selectedMedia.length && (
          <p className="admin-empty">No media in this project yet.</p>
        )}
      </section>
    </main>
  );
}

import React, { useState, useEffect } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import { db, handleFirestoreError, OperationType } from '../../lib/firebase';
import { doc, getDoc, setDoc, serverTimestamp, collection, addDoc, updateDoc } from 'firebase/firestore';
import { ArrowLeft, Save, UploadCloud } from 'lucide-react';
import { useForm } from 'react-hook-form';
import { resizeImageToBase64 } from '../../lib/imageUtils';

interface ProjectFormData {
  title: string;
  description: string;
  category: string;
  imageUrl: string;
  link: string;
  order: number;
}

export default function ProjectForm() {
  const { id } = useParams();
  const navigate = useNavigate();
  const [loading, setLoading] = useState(false);
  const [initialLoading, setInitialLoading] = useState(!!id);
  const [uploadProgress, setUploadProgress] = useState<number | null>(null);

  const { register, handleSubmit, reset, setValue, watch, formState: { errors } } = useForm<ProjectFormData>();

  const currentImageUrl = watch('imageUrl');

  useEffect(() => {
    async function loadProject() {
      if (!id) return;
      try {
        const docRef = doc(db, 'projects', id);
        const docSnap = await getDoc(docRef);
        if (docSnap.exists()) {
          reset(docSnap.data() as ProjectFormData);
        }
      } catch (error) {
        handleFirestoreError(error, OperationType.GET, `projects/${id}`);
      } finally {
        setInitialLoading(false);
      }
    }
    loadProject();
  }, [id, reset]);

  const handleFileUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    setUploadProgress(10);
    try {
      const base64Url = await resizeImageToBase64(file);
      setValue('imageUrl', base64Url, { shouldValidate: true });
      setUploadProgress(100);
      setTimeout(() => setUploadProgress(null), 1000);
    } catch (error) {
      console.error('Upload failed', error);
      alert('Failed to process image. Please try another one.');
      setUploadProgress(null);
    }
  };

  const onSubmit = async (data: ProjectFormData) => {
    setLoading(true);
    try {
      const payload = {
        ...data,
        order: Number(data.order) || 0,
        updatedAt: serverTimestamp(),
      };

      if (id) {
        await updateDoc(doc(db, 'projects', id), payload);
      } else {
        const createPayload = {
          ...payload,
          createdAt: serverTimestamp(),
        };
        // Use custom id to match REST rules exactly if needed, but addDoc is fine, firestore rules use isValidProject
        // wait, our rule for create validates `data.createdAt == request.time`. serverTimestamp() provides this.
        await addDoc(collection(db, 'projects'), createPayload);
      }
      navigate('/admin');
    } catch (error) {
       handleFirestoreError(error, id ? OperationType.UPDATE : OperationType.CREATE, id ? `projects/${id}` : 'projects');
    } finally {
      setLoading(false);
    }
  };

  if (initialLoading) return <div>Loading...</div>;

  return (
    <div>
      <button 
        onClick={() => navigate('/admin')}
        className="flex items-center gap-2 text-gray-500 hover:text-gray-900 mb-6 transition"
      >
        <ArrowLeft size={20} />
        Back to Projects
      </button>

      <div className="bg-white rounded-2xl shadow-sm border border-gray-100 p-8">
        <h2 className="text-2xl font-bold text-gray-900 mb-8">
          {id ? 'Edit Project' : 'New Project'}
        </h2>

        <form onSubmit={handleSubmit(onSubmit)} className="space-y-6">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="md:col-span-2">
              <label className="block text-sm font-medium text-gray-700 mb-2">Project Image</label>
              <div className="flex items-center gap-6">
                {currentImageUrl && (
                  <img src={currentImageUrl} alt="Preview" className="w-32 h-32 object-cover rounded-xl border border-gray-200" />
                )}
                <div className="flex-1 space-y-4">
                  <label className="flex items-center justify-center w-full px-4 py-8 border-2 border-dashed border-gray-300 rounded-xl hover:bg-gray-50 hover:border-[#00BFFF] transition-all cursor-pointer">
                    <div className="space-y-1 text-center">
                      <UploadCloud className="mx-auto h-8 w-8 text-gray-400" />
                      <div className="text-sm text-gray-600">
                        <span className="font-medium text-[#00BFFF]">Click to upload</span> or drag and drop
                      </div>
                      <p className="text-xs text-gray-500">PNG, JPG, GIF up to 5MB</p>
                    </div>
                    <input type="file" className="hidden" accept="image/*" onChange={handleFileUpload} />
                  </label>
                  {uploadProgress !== null && (
                    <div className="w-full bg-gray-200 rounded-full h-2.5">
                      <div className="bg-[#00BFFF] h-2.5 rounded-full" style={{ width: `${uploadProgress}%` }}></div>
                    </div>
                  )}

                  <div className="relative flex items-center">
                    <div className="flex-grow border-t border-gray-200"></div>
                    <span className="flex-shrink-0 mx-4 text-gray-400 text-sm">OR</span>
                    <div className="flex-grow border-t border-gray-200"></div>
                  </div>

                  <div>
                    <label className="block text-xs font-medium text-gray-500 mb-1">Paste Image URL</label>
                    <input 
                      type="url"
                      {...register('imageUrl', { required: 'Image is required' })}
                      placeholder="https://example.com/image.jpg"
                      className="w-full px-4 py-3 rounded-xl bg-gray-50 border border-gray-200 focus:ring-2 focus:ring-[#00BFFF] outline-none"
                    />
                  </div>
                </div>
              </div>
              {errors.imageUrl && <span className="text-red-500 text-sm mt-2 block">{errors.imageUrl.message}</span>}
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">Title</label>
              <input 
                {...register('title', { required: 'Title is required' })}
                className="w-full px-4 py-3 rounded-xl bg-gray-50 border border-gray-200 focus:ring-2 focus:ring-blue-600 outline-none"
              />
              {errors.title && <span className="text-red-500 text-sm mt-1">{errors.title.message}</span>}
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">Category</label>
              <input 
                {...register('category', { required: 'Category is required' })}
                placeholder="e.g. Web Design, Branding..."
                className="w-full px-4 py-3 rounded-xl bg-gray-50 border border-gray-200 focus:ring-2 focus:ring-blue-600 outline-none"
              />
              {errors.category && <span className="text-red-500 text-sm mt-1">{errors.category.message}</span>}
            </div>
          </div>

          <div>
             <label className="block text-sm font-medium text-gray-700 mb-2">Project Link (Optional)</label>
              <input 
                {...register('link')}
                placeholder="https://myproject.com"
                className="w-full px-4 py-3 rounded-xl bg-gray-50 border border-gray-200 focus:ring-2 focus:ring-blue-600 outline-none"
              />
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">Description</label>
            <textarea 
              {...register('description', { required: 'Description is required' })}
              rows={4}
              className="w-full px-4 py-3 rounded-xl bg-gray-50 border border-gray-200 focus:ring-2 focus:ring-blue-600 outline-none resize-none"
            />
            {errors.description && <span className="text-red-500 text-sm mt-1">{errors.description.message}</span>}
          </div>

          <div>
             <label className="block text-sm font-medium text-gray-700 mb-2">Display Order</label>
              <input 
                type="number"
                {...register('order')}
                placeholder="0"
                className="w-full px-4 py-3 rounded-xl bg-gray-50 border border-gray-200 focus:ring-2 focus:ring-blue-600 outline-none"
              />
          </div>

          <div className="pt-4 flex justify-end">
            <button 
              type="submit"
              disabled={loading}
              className="px-6 py-3 bg-blue-600 text-white rounded-xl font-medium hover:bg-blue-700 transition flex items-center gap-2 disabled:opacity-50"
            >
              {loading ? 'Saving...' : (
                <>
                  <Save size={20} />
                  Save Project
                </>
              )}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}

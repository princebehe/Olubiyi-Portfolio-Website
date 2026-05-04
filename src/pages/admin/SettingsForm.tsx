import React, { useState, useEffect } from 'react';
import { db, handleFirestoreError, OperationType } from '../../lib/firebase';
import { doc, getDoc, setDoc, serverTimestamp } from 'firebase/firestore';
import { Save, UploadCloud } from 'lucide-react';
import { useForm } from 'react-hook-form';
import { resizeImageToBase64 } from '../../lib/imageUtils';

interface SettingsFormData {
  heroImageUrl: string;
  heroTagline: string;
  heroHeadline1: string;
  heroHeadlineHighlight: string;
  heroHeadline2: string;
  heroDescription: string;
  aboutTagline: string;
  aboutHeadline1: string;
  aboutHeadlineHighlight: string;
  aboutText1: string;
  aboutText2: string;
  skillsTagline: string;
  skillsHeadline1: string;
  skillsHeadlineHighlight: string;
  skillsDescription: string;
  servicesTagline: string;
  servicesHeadline: string;
  servicesDescription: string;
  service1Title: string;
  service1Description: string;
  service2Title: string;
  service2Description: string;
  service3Title: string;
  service3Description: string;
  service4Title: string;
  service4Description: string;
  contactTagline: string;
  contactHeadline: string;
  contactHeadlineHighlight: string;
  contactDescription: string;
}

export default function SettingsForm() {
  const [loading, setLoading] = useState(false);
  const [initialLoading, setInitialLoading] = useState(true);
  const [uploadProgress, setUploadProgress] = useState<number | null>(null);

  const { register, handleSubmit, reset, setValue, watch } = useForm<SettingsFormData>();

  const currentHeroImage = watch('heroImageUrl');

  useEffect(() => {
    async function loadSettings() {
      try {
        const docRef = doc(db, 'settings', 'general');
        const docSnap = await getDoc(docRef);
        if (docSnap.exists()) {
          const parsed = JSON.parse(docSnap.data().value);
          reset(parsed);
        }
      } catch (error) {
        handleFirestoreError(error, OperationType.GET, 'settings/general');
      } finally {
        setInitialLoading(false);
      }
    }
    loadSettings();
  }, [reset]);

  const handleFileUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    setUploadProgress(10);
    try {
      const base64Url = await resizeImageToBase64(file);
      setValue('heroImageUrl', base64Url, { shouldValidate: true });
      setUploadProgress(100);
      setTimeout(() => setUploadProgress(null), 1000);
    } catch (error) {
      console.error('Upload failed', error);
      alert('Failed to process image. Please try another one.');
      setUploadProgress(null);
    }
  };

  const onSubmit = async (data: SettingsFormData) => {
    setLoading(true);
    try {
      const payload = {
        value: JSON.stringify(data),
        updatedAt: serverTimestamp(),
      };
      await setDoc(doc(db, 'settings', 'general'), payload);
      alert('Settings saved successfully!');
    } catch (error) {
       handleFirestoreError(error, OperationType.UPDATE, 'settings/general');
    } finally {
      setLoading(false);
    }
  };

  if (initialLoading) return <div>Loading...</div>;

  return (
    <div>
      <div className="bg-white rounded-2xl shadow-sm border border-gray-100 p-8">
        <h2 className="text-2xl font-bold text-gray-900 mb-8">
          Site Settings
        </h2>

        <form onSubmit={handleSubmit(onSubmit)} className="space-y-12">
          {/* ====== Hero Section ====== */}
          <div className="space-y-6">
            <h3 className="text-xl font-semibold border-b pb-2">Hero Section</h3>
            
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Tagline</label>
              <input 
                type="text" 
                {...register('heroTagline')} 
                placeholder="Web Developer & Graphic Designer"
                className="w-full px-4 py-3 rounded-xl bg-gray-50 border border-gray-200 focus:ring-2 focus:ring-[#00BFFF] outline-none" 
              />
            </div>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Headline Part 1</label>
                <input 
                  type="text" 
                  {...register('heroHeadline1')} 
                  placeholder="Transforming"
                  className="w-full px-4 py-3 rounded-xl bg-gray-50 border border-gray-200 focus:ring-2 focus:ring-[#00BFFF] outline-none" 
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Headline Highlight</label>
                <input 
                  type="text" 
                  {...register('heroHeadlineHighlight')} 
                  placeholder="Ideas"
                  className="w-full px-4 py-3 rounded-xl bg-gray-50 border border-gray-200 focus:ring-2 focus:ring-[#00BFFF] outline-none" 
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Headline Part 2</label>
                <input 
                  type="text" 
                  {...register('heroHeadline2')} 
                  placeholder="into Digital Reality."
                  className="w-full px-4 py-3 rounded-xl bg-gray-50 border border-gray-200 focus:ring-2 focus:ring-[#00BFFF] outline-none" 
                />
              </div>
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Description</label>
              <textarea 
                {...register('heroDescription')} 
                rows={3}
                placeholder="Professional & Creative Web Developer & Designer..."
                className="w-full px-4 py-3 rounded-xl bg-gray-50 border border-gray-200 focus:ring-2 focus:ring-[#00BFFF] outline-none" 
              />
            </div>

            <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Hero Image</label>
                <div className="flex flex-col gap-6">
                  {currentHeroImage && (
                    <img src={currentHeroImage} alt="Hero Preview" className="w-48 h-48 object-cover rounded-full border-4 border-white shadow-xl mx-auto" />
                  )}
                  <div className="flex-1 w-full space-y-4">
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
                        {...register('heroImageUrl')}
                        placeholder="https://example.com/image.jpg"
                        className="w-full px-4 py-3 rounded-xl bg-gray-50 border border-gray-200 focus:ring-2 focus:ring-[#00BFFF] outline-none"
                      />
                    </div>
                  </div>
                </div>
            </div>
          </div>

          {/* ====== About Section ====== */}
          <div className="space-y-6">
            <h3 className="text-xl font-semibold border-b pb-2">About Section</h3>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Tagline</label>
              <input 
                type="text" 
                {...register('aboutTagline')} 
                placeholder="Who I Am"
                className="w-full px-4 py-3 rounded-xl bg-gray-50 border border-gray-200 focus:ring-2 focus:ring-[#00BFFF] outline-none" 
              />
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Headline Part 1</label>
                <input 
                  type="text" 
                  {...register('aboutHeadline1')} 
                  placeholder="Building Digital Experiences That"
                  className="w-full px-4 py-3 rounded-xl bg-gray-50 border border-gray-200 focus:ring-2 focus:ring-[#00BFFF] outline-none" 
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Headline Highlight</label>
                <input 
                  type="text" 
                  {...register('aboutHeadlineHighlight')} 
                  placeholder="Deliver Results"
                  className="w-full px-4 py-3 rounded-xl bg-gray-50 border border-gray-200 focus:ring-2 focus:ring-[#00BFFF] outline-none" 
                />
              </div>
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Paragraph 1</label>
              <textarea 
                {...register('aboutText1')} 
                rows={3}
                placeholder="I specialize in bridging the gap..."
                className="w-full px-4 py-3 rounded-xl bg-gray-50 border border-gray-200 focus:ring-2 focus:ring-[#00BFFF] outline-none" 
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Paragraph 2</label>
              <textarea 
                {...register('aboutText2')} 
                rows={3}
                placeholder="Whether you are a small business..."
                className="w-full px-4 py-3 rounded-xl bg-gray-50 border border-gray-200 focus:ring-2 focus:ring-[#00BFFF] outline-none" 
              />
            </div>
          </div>

          {/* ====== Skills Section ====== */}
          <div className="space-y-6">
            <h3 className="text-xl font-semibold border-b pb-2">Skills Section</h3>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Tagline</label>
              <input 
                type="text" 
                {...register('skillsTagline')} 
                placeholder="Capabilities"
                className="w-full px-4 py-3 rounded-xl bg-gray-50 border border-gray-200 focus:ring-2 focus:ring-[#00BFFF] outline-none" 
              />
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Headline</label>
                <input 
                  type="text" 
                  {...register('skillsHeadline1')} 
                  placeholder="Technical"
                  className="w-full px-4 py-3 rounded-xl bg-gray-50 border border-gray-200 focus:ring-2 focus:ring-[#00BFFF] outline-none" 
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Headline Highlight</label>
                <input 
                  type="text" 
                  {...register('skillsHeadlineHighlight')} 
                  placeholder="Arsenal"
                  className="w-full px-4 py-3 rounded-xl bg-gray-50 border border-gray-200 focus:ring-2 focus:ring-[#00BFFF] outline-none" 
                />
              </div>
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Description</label>
              <textarea 
                {...register('skillsDescription')} 
                rows={2}
                placeholder="A versatile set of skills to handle projects..."
                className="w-full px-4 py-3 rounded-xl bg-gray-50 border border-gray-200 focus:ring-2 focus:ring-[#00BFFF] outline-none" 
              />
            </div>
          </div>

          {/* ====== Services Section ====== */}
          <div className="space-y-6">
            <h3 className="text-xl font-semibold border-b pb-2">Services Section</h3>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Headline</label>
              <input 
                type="text" 
                {...register('servicesHeadline')} 
                placeholder="My Services"
                className="w-full px-4 py-3 rounded-xl bg-gray-50 border border-gray-200 focus:ring-2 focus:ring-[#00BFFF] outline-none" 
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Description</label>
              <textarea 
                {...register('servicesDescription')} 
                rows={2}
                placeholder="Comprehensive digital solutions tailored for your business needs."
                className="w-full px-4 py-3 rounded-xl bg-gray-50 border border-gray-200 focus:ring-2 focus:ring-[#00BFFF] outline-none" 
              />
            </div>
            
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mt-6">
              {[1, 2, 3, 4].map((num) => (
                <div key={num} className="p-4 bg-gray-50 border border-gray-200 rounded-xl space-y-4">
                  <h4 className="font-medium text-gray-900 border-b pb-2">Service Item {num}</h4>
                  <div>
                    <label className="block text-xs font-medium text-gray-500 mb-1">Title</label>
                    <input 
                      type="text" 
                      {...register(`service${num}Title` as any)} 
                      placeholder={`Service ${num} Title`}
                      className="w-full px-4 py-2 rounded-lg bg-white border border-gray-200 focus:ring-2 focus:ring-[#00BFFF] outline-none text-sm" 
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-medium text-gray-500 mb-1">Description</label>
                    <textarea 
                      {...register(`service${num}Description` as any)} 
                      rows={3}
                      placeholder={`Service ${num} Description`}
                      className="w-full px-4 py-2 rounded-lg bg-white border border-gray-200 focus:ring-2 focus:ring-[#00BFFF] outline-none text-sm" 
                    />
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* ====== Contact Section ====== */}
          <div className="space-y-6">
            <h3 className="text-xl font-semibold border-b pb-2">Contact Section</h3>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Tagline</label>
              <input 
                type="text" 
                {...register('contactTagline')} 
                placeholder="Get In Touch"
                className="w-full px-4 py-3 rounded-xl bg-gray-50 border border-gray-200 focus:ring-2 focus:ring-[#00BFFF] outline-none" 
              />
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Headline</label>
                <input 
                  type="text" 
                  {...register('contactHeadline')} 
                  placeholder="Let's Start"
                  className="w-full px-4 py-3 rounded-xl bg-gray-50 border border-gray-200 focus:ring-2 focus:ring-[#00BFFF] outline-none" 
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Headline Highlight</label>
                <input 
                  type="text" 
                  {...register('contactHeadlineHighlight')} 
                  placeholder="Working Together"
                  className="w-full px-4 py-3 rounded-xl bg-gray-50 border border-gray-200 focus:ring-2 focus:ring-[#00BFFF] outline-none" 
                />
              </div>
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Description</label>
              <textarea 
                {...register('contactDescription')} 
                rows={2}
                placeholder="Have a project in mind or just want to chat?..."
                className="w-full px-4 py-3 rounded-xl bg-gray-50 border border-gray-200 focus:ring-2 focus:ring-[#00BFFF] outline-none" 
              />
            </div>
          </div>

          <div className="pt-4 flex justify-end sticky bottom-0 bg-white py-4 border-t mt-8 z-10">
            <p className="text-xs text-gray-500 my-auto mr-4">Changes will appear on the homepage immediately upon saving.</p>
            <button 
              type="submit"
              disabled={loading}
              className="px-6 py-3 bg-blue-600 text-white rounded-xl font-medium hover:bg-blue-700 transition flex items-center gap-2 disabled:opacity-50"
            >
              {loading ? 'Saving...' : (
                <>
                  <Save size={20} />
                  Save Settings
                </>
              )}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}

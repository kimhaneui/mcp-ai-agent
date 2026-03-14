'use client';

import {useState} from 'react';
import {useTranslations, useLocale} from 'next-intl';
import {SERVICES, type ServiceConfig} from '@/lib/services-config';

interface AddConnectionModalProps {
  open: boolean;
  onClose: () => void;
  onSubmit: (serviceName: string, credentials: Record<string, string>) => Promise<void>;
  existingServices: string[];
}

export default function AddConnectionModal({
  open,
  onClose,
  onSubmit,
  existingServices,
}: AddConnectionModalProps) {
  const t = useTranslations('Connections');
  const tCommon = useTranslations('Common');
  const locale = useLocale();
  const [selectedService, setSelectedService] = useState<ServiceConfig | null>(null);
  const [formData, setFormData] = useState<Record<string, string>>({});
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState<string | null>(null);

  if (!open) return null;

  const availableServices = SERVICES.filter(
    (s) => !existingServices.includes(s.id)
  );

  function handleFieldChange(fieldName: string, value: string) {
    setFormData((prev) => ({...prev, [fieldName]: value}));
  }

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    if (!selectedService) return;

    setSubmitting(true);
    setError(null);

    try {
      await onSubmit(selectedService.id, formData);
      // Reset and close on success
      setSelectedService(null);
      setFormData({});
      onClose();
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Failed to add connection');
    } finally {
      setSubmitting(false);
    }
  }

  function handleClose() {
    setSelectedService(null);
    setFormData({});
    setError(null);
    onClose();
  }

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50">
      <div className="mx-4 w-full max-w-md rounded-xl bg-white p-6 shadow-xl dark:bg-zinc-900">
        <div className="mb-4 flex items-center justify-between">
          <h2 className="text-lg font-semibold text-zinc-900 dark:text-zinc-100">
            {t('addNew')}
          </h2>
          <button
            onClick={handleClose}
            className="text-zinc-400 hover:text-zinc-600 dark:hover:text-zinc-200"
          >
            {tCommon('close')}
          </button>
        </div>

        {error && (
          <div className="mb-4 rounded-md bg-red-50 px-3 py-2 text-sm text-red-700 dark:bg-red-900/20 dark:text-red-400">
            {error}
          </div>
        )}

        {!selectedService ? (
          <div className="space-y-2">
            <p className="mb-3 text-sm text-zinc-600 dark:text-zinc-400">
              {t('selectService')}
            </p>
            {availableServices.length === 0 ? (
              <p className="py-4 text-center text-sm text-zinc-500">
                All services are already connected.
              </p>
            ) : (
              availableServices.map((service) => (
                <button
                  key={service.id}
                  onClick={() => setSelectedService(service)}
                  className="flex w-full items-center gap-3 rounded-lg border border-zinc-200 p-3 text-left transition-colors hover:bg-zinc-50 dark:border-zinc-800 dark:hover:bg-zinc-800"
                >
                  <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-zinc-100 text-sm font-bold text-zinc-700 dark:bg-zinc-800 dark:text-zinc-300">
                    {service.icon}
                  </div>
                  <div>
                    <p className="font-medium text-zinc-900 dark:text-zinc-100">
                      {locale === 'ko' ? service.nameKo : service.name}
                    </p>
                    <p className="text-sm text-zinc-500 dark:text-zinc-400">
                      {locale === 'ko' ? service.descriptionKo : service.description}
                    </p>
                  </div>
                </button>
              ))
            )}
          </div>
        ) : selectedService.authType === 'oauth' ? (
          <div className="space-y-4">
            {/* OAuth 간편 연결 */}
            <div className="flex items-center gap-2 rounded-md bg-zinc-50 px-3 py-2 dark:bg-zinc-800">
              <span className="text-sm font-medium text-zinc-700 dark:text-zinc-300">
                {locale === 'ko' ? selectedService.nameKo : selectedService.name}
              </span>
              <button
                type="button"
                onClick={() => {
                  setSelectedService(null);
                  setFormData({});
                }}
                className="ml-auto text-xs text-zinc-500 hover:text-zinc-700 dark:hover:text-zinc-300"
              >
                {tCommon('back')}
              </button>
            </div>

            <div className="rounded-lg border border-green-200 bg-green-50 p-4 dark:border-green-900 dark:bg-green-900/20">
              <div className="mb-3 flex items-center gap-2">
                <svg className="h-5 w-5 text-green-600 dark:text-green-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
                </svg>
                <h3 className="text-sm font-semibold text-green-900 dark:text-green-300">
                  {locale === 'ko' ? '클릭 한 번으로 간편 연결' : 'Easy One-Click Connect'}
                </h3>
              </div>
              <p className="mb-4 text-xs text-green-800 dark:text-green-400">
                {locale === 'ko'
                  ? '복잡한 API 키 입력 없이 클릭만으로 연결할 수 있습니다. 권한 승인 페이지로 이동합니다.'
                  : 'Connect without complex API keys. Just click to authorize permissions.'}
              </p>

              <button
                type="button"
                onClick={() => {
                  alert(locale === 'ko'
                    ? `${selectedService.nameKo} OAuth 연결 기능은 현재 준비 중입니다.\n\n현재는 수동으로 연결해주세요:\n1. "${locale === 'ko' ? 'API 키 생성' : 'Create API Key'}" 버튼 클릭\n2. 인증 정보 복사\n3. 다시 돌아와서 입력`
                    : `${selectedService.name} OAuth connection is coming soon.\n\nFor now, please connect manually:\n1. Click "Create API Key"\n2. Copy credentials\n3. Come back and enter them`
                  );
                }}
                className="w-full rounded-md bg-green-600 px-4 py-2.5 text-sm font-medium text-white transition-colors hover:bg-green-700"
              >
                {locale === 'ko' ? `${selectedService.nameKo}으로 연결 (준비 중)` : `Connect with ${selectedService.name} (Coming Soon)`}
              </button>

              <div className="mt-3 pt-3 border-t border-green-300 dark:border-green-800">
                <p className="mb-2 text-xs font-medium text-green-900 dark:text-green-300">
                  {locale === 'ko' ? '지금 바로 연결하시려면:' : 'Connect now:'}
                </p>
                <div className="flex gap-2">
                  <button
                    type="button"
                    onClick={() => window.open(selectedService.apiKeyUrl, '_blank')}
                    className="flex-1 rounded-md bg-white border border-green-300 px-3 py-1.5 text-xs font-medium text-green-700 transition-colors hover:bg-green-50 dark:bg-zinc-900 dark:border-green-700 dark:text-green-300 dark:hover:bg-green-900/30"
                  >
                    {locale === 'ko' ? 'API 키 생성' : 'Create API Key'}
                  </button>
                  {selectedService.docsUrl && (
                    <button
                      type="button"
                      onClick={() => window.open(selectedService.docsUrl, '_blank')}
                      className="rounded-md border border-green-300 px-3 py-1.5 text-xs font-medium text-green-700 transition-colors hover:bg-green-50 dark:border-green-700 dark:text-green-300 dark:hover:bg-green-900/30"
                    >
                      {locale === 'ko' ? '문서' : 'Docs'}
                    </button>
                  )}
                </div>
              </div>
            </div>

            <button
              type="button"
              onClick={handleClose}
              className="w-full rounded-md border border-zinc-300 px-4 py-2 text-sm transition-colors hover:bg-zinc-50 dark:border-zinc-700 dark:hover:bg-zinc-800"
            >
              {tCommon('cancel')}
            </button>
          </div>
        ) : (
          <form onSubmit={handleSubmit} className="space-y-4">
            {/* API Key 수동 입력 */}
            <div className="flex items-center gap-2 rounded-md bg-zinc-50 px-3 py-2 dark:bg-zinc-800">
              <span className="text-sm font-medium text-zinc-700 dark:text-zinc-300">
                {locale === 'ko' ? selectedService.nameKo : selectedService.name}
              </span>
              <button
                type="button"
                onClick={() => {
                  setSelectedService(null);
                  setFormData({});
                }}
                className="ml-auto text-xs text-zinc-500 hover:text-zinc-700 dark:hover:text-zinc-300"
              >
                {tCommon('back')}
              </button>
            </div>

            {/* API Key Generation Helper */}
            <div className="rounded-lg border border-blue-200 bg-blue-50 p-3 dark:border-blue-900 dark:bg-blue-900/20">
              <p className="mb-2 text-xs font-medium text-blue-900 dark:text-blue-300">
                {locale === 'ko' ? '🔑 API 키가 필요하신가요?' : '🔑 Need an API key?'}
              </p>
              <div className="flex gap-2">
                <button
                  type="button"
                  onClick={() => window.open(selectedService.apiKeyUrl, '_blank')}
                  className="flex-1 rounded-md bg-blue-600 px-3 py-1.5 text-xs font-medium text-white transition-colors hover:bg-blue-700"
                >
                  {locale === 'ko' ? 'API 키 생성하기' : 'Create API Key'}
                </button>
                {selectedService.docsUrl && (
                  <button
                    type="button"
                    onClick={() => window.open(selectedService.docsUrl, '_blank')}
                    className="rounded-md border border-blue-300 px-3 py-1.5 text-xs font-medium text-blue-700 transition-colors hover:bg-blue-100 dark:border-blue-700 dark:text-blue-300 dark:hover:bg-blue-900/30"
                  >
                    {locale === 'ko' ? '문서' : 'Docs'}
                  </button>
                )}
              </div>
            </div>

            {selectedService.fields.map((field) => (
              <div key={field.name}>
                <label className="mb-1 block text-sm font-medium text-zinc-700 dark:text-zinc-300">
                  {locale === 'ko' ? field.labelKo : field.label}
                  {field.required && <span className="text-red-500"> *</span>}
                </label>
                <input
                  type={field.type}
                  name={field.name}
                  placeholder={field.placeholder}
                  required={field.required}
                  value={formData[field.name] ?? ''}
                  onChange={(e) => handleFieldChange(field.name, e.target.value)}
                  className="w-full rounded-md border border-zinc-300 bg-transparent px-3 py-2 text-sm placeholder:text-zinc-400 focus:border-zinc-500 focus:outline-none focus:ring-1 focus:ring-zinc-500 dark:border-zinc-700 dark:placeholder:text-zinc-600"
                />
              </div>
            ))}

            <div className="flex justify-end gap-2 pt-2">
              <button
                type="button"
                onClick={handleClose}
                className="rounded-md border border-zinc-300 px-4 py-2 text-sm transition-colors hover:bg-zinc-50 dark:border-zinc-700 dark:hover:bg-zinc-800"
              >
                {tCommon('cancel')}
              </button>
              <button
                type="submit"
                disabled={submitting}
                className="rounded-md bg-zinc-900 px-4 py-2 text-sm text-white transition-colors hover:bg-zinc-800 disabled:opacity-50 dark:bg-zinc-100 dark:text-zinc-900 dark:hover:bg-zinc-200"
              >
                {submitting ? tCommon('loading') : tCommon('save')}
              </button>
            </div>
          </form>
        )}
      </div>
    </div>
  );
}

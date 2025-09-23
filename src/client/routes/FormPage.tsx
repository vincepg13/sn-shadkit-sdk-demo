/* eslint-disable @servicenow/sdk-app-plugin/no-dynamic-import */
import { lazy } from 'react';
import { useParams, useSearchParams, useNavigate } from 'react-router';
import { Alert, AlertDescription, AlertTitle } from '@/components/ui/alert';

const SnFormWrapper = lazy(() => import('sn-shadcn-kit/form').then(module => ({ default: module.SnFormWrapper })));

export function FormPage() {
  const apis = {
    formData: '/api/659318/react_form/fd',
    refDisplay: '/api/659318/react_form/ref_display',
  };

  const navigate = useNavigate();
  const { table, id } = useParams();
  const [searchParams] = useSearchParams();
  const apiUrl = `${apis.formData}/${table}/${id}?view=${searchParams.get('view') || ''}`;

  function snInsert(submissionGuid: string) {
    if (id === '-1' && id !== submissionGuid) {
      // Navigate to the new record’s route with the new guid
      navigate({
        pathname: `/form/table/${table}/id/${submissionGuid}`,
        search: `?${searchParams.get('view') || ''}`,
      });
    }
  }
  return (
    <div className="flex flex-col items-center justify-center w-full h-full gap-4">
      <Alert>
        <AlertTitle className="flex gap-2 items-center justify-between border-b pb-2 mb-1 text-lg">
          <span>ServiceNow Forms</span>
          <img src="https://opsmatters.com/sites/default/files/logos/servicenow-thumb.png" className="w-8 rounded-md" />
        </AlertTitle>
        <AlertDescription className="text-base">
          <p>
            This demo page shows how to use the SnFormWrapper component from sn-shadcn-kit to render ServiceNow forms.
            To use this component you must point it at a metadata endpoint and return an $sp.getForm object. The
            component will then render the form and handle all form logic for you including field types, client scripts,
            UI policies, validation and UI actions.
          </p>
          <p>
            The form also contains the following components that can be used on their own:{' '}
            <em className="font-semibold">SnClippy</em> for attachments,
            <em className="font-semibold">SnActivity</em> for viewing the activity stream,{' '}
            <em className="font-semibold">SnTabs</em> for rendering content, and{' '}
            <em className="font-semibold">SnScriptEditor</em> for modifying scripts
          </p>
        </AlertDescription>
      </Alert>
      <div className="w-full p-6 bg-card rounded-lg inset-shadow-xs shadow-lg">
        <SnFormWrapper apis={{ ...apis, formData: apiUrl }} table={table} guid={id} snInsert={snInsert} />
      </div>
    </div>
  );
}

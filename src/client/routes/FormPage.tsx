import { useParams } from "react-router";
import { SnFormWrapper } from "sn-shadcn-kit/form";

export function FormPage() {
  const apis = {
    formData: "/api/659318/react_form/fd",
    refDisplay: "/api/659318/react_form/ref_display",
  };

  const { table, id } = useParams();
  const apiUrl = `${apis.formData}/${table}/${id}?view=quick_load`;

  return (
    <div className="flex flex-col items-center justify-center w-full h-full">
      <SnFormWrapper apis={{ ...apis, formData: apiUrl }} table={table} guid={id} />
    </div>
  );
}

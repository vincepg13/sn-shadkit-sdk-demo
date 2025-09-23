import { SnScriptEditor } from 'sn-shadcn-kit/script';

export function ScriptPage() {
  return <SnScriptEditor snType="script" table="sp_widget" fieldName="script" />;
}

/* eslint-disable @servicenow/sdk-app-plugin/file-extension-in-import */
import Layout from "./layout/Layout";
import { UserPage } from "./routes/UserPage";
import HomePage from "./routes/HomePage";
import { FormPage } from "./routes/FormPage";
import { TablePage } from "./routes/TablePage";
import { createHashRouter } from "react-router";
import GeneralError from "./routes/errors/GeneralError";
import NotFoundError from "./routes/errors/NotFoundError";
import { ScriptPage } from "./routes/ScriptPage";

export function makeRouter() {
  return createHashRouter([
    {
      path: "/",
      element: <Layout />,
      errorElement: <GeneralError />,
      children: [
        { index: true, element: <HomePage /> },
        { path: "table", element: <TablePage /> },
        { path: "form/table/:table/id/:id", element: <FormPage /> },
        { path: "user", element: <UserPage /> },
        { path: "script", element: <ScriptPage /> },
        { path: "*", element: <NotFoundError /> },
      ],
    },
  ]);
}

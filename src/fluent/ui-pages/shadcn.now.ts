import '@servicenow/sdk/global'
import { UiPage } from '@servicenow/sdk/core'
import htmlPage from '../../client/index.html'

UiPage({
    $id: Now.ID['skit-sdk-demo'],
    endpoint: 'x_659318_sksdk_demo.do',
    description: 'Shadcn UI Kit SDK Demo',
    category: 'general',
    html: htmlPage,
    direct: true,
})
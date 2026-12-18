import { BrowserRouter, Navigate, Route, Routes } from 'react-router-dom';
import { AdminLayout } from '../layouts/AdminLayout';
import { PublicLayout } from '../layouts/PublicLayout';
import { PublicRoutePage, AdminLoginPage } from '../pages/PublicRoutePage';
import { AdminRoutePage } from '../pages/AdminRoutePage';
import { DemoStoreProvider } from './store/DemoStoreProvider';

const foundationRoutes = ['about', 'institutions', 'initiatives', 'sports-management', 'events', 'gallery', 'videos', 'contact'];
const instituteRoutes = ['about', 'courses', 'events', 'gallery', 'videos', 'contact'];
const adminRoutes = ['institutions', 'events', 'registrations', 'programmes', 'media', 'content', 'enquiries', 'reports', 'users', 'settings'];

function GuardedAdminPage() {
  return sessionStorage.getItem('abhidnya-demo-admin') === 'true' ? <AdminRoutePage/> : <Navigate to="/admin/login" replace/>;
}

export function App() {
  return <DemoStoreProvider><BrowserRouter><Routes>
    <Route element={<PublicLayout institutionIndex={0} />}><Route index element={<PublicRoutePage/>} />{foundationRoutes.map((path) => <Route key={path} path={path} element={<PublicRoutePage/>} />)}<Route path="initiatives/:slug" element={<PublicRoutePage/>} /><Route path="events/:slug" element={<PublicRoutePage/>} /><Route path="gallery/:slug" element={<PublicRoutePage/>} /><Route path="videos/:slug" element={<PublicRoutePage/>} /><Route path="not-found" element={<PublicRoutePage/>} /></Route>
    <Route path="sanas-infotech" element={<PublicLayout institutionIndex={1} />}><Route index element={<PublicRoutePage/>} />{instituteRoutes.map((path) => <Route key={path} path={path} element={<PublicRoutePage/>} />)}<Route path="courses/:slug" element={<PublicRoutePage/>} /><Route path="events/:slug" element={<PublicRoutePage/>} /><Route path="gallery/:slug" element={<PublicRoutePage/>} /><Route path="videos/:slug" element={<PublicRoutePage/>} /></Route>
    <Route path="sanas-institute" element={<PublicLayout institutionIndex={2} />}><Route index element={<PublicRoutePage/>} />{instituteRoutes.map((path) => <Route key={path} path={path} element={<PublicRoutePage/>} />)}<Route path="courses/:slug" element={<PublicRoutePage/>} /><Route path="events/:slug" element={<PublicRoutePage/>} /><Route path="gallery/:slug" element={<PublicRoutePage/>} /><Route path="videos/:slug" element={<PublicRoutePage/>} /></Route>
    <Route path="admin/login" element={<AdminLayout/>}><Route index element={<AdminLoginPage/>}/></Route>
    <Route path="admin" element={<AdminLayout/>}><Route index element={<GuardedAdminPage/>}/>{adminRoutes.map((path)=><Route key={path} path={path} element={<GuardedAdminPage/>}/>)}</Route>
    <Route path="*" element={<Navigate to="/not-found" replace />} />
  </Routes></BrowserRouter></DemoStoreProvider>;
}

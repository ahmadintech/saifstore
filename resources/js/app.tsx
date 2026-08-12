import '../css/app.css';


import { createInertiaApp } from '@inertiajs/react';
import { resolvePageComponent } from 'laravel-vite-plugin/inertia-helpers';
import { createRoot } from 'react-dom/client';
import { Toaster } from 'react-hot-toast';
import { CartProvider } from './context/CartContext';
import { WishlistProvider } from './context/WishlistContext';
import ClientLayoutWrapper from './Layouts/ClientLayoutWrapper';

import DashboardLayout from './Layouts/DashboardLayout';

const appName = import.meta.env.VITE_APP_NAME || 'Alhakeem Book Store';

createInertiaApp({
    title: (title) => title ? `${title} - ${appName}` : appName,
    resolve: async (name) => {
        const module = await resolvePageComponent(
            `./Pages/${name}.tsx`,
            import.meta.glob('./Pages/**/*.tsx'),
        ) as any;
        
        module.default.layout = module.default.layout || ((page: any) => {
            if (name.startsWith('Dashboard/')) {
                return <DashboardLayout>{page}</DashboardLayout>;
            }
            return (
                <ClientLayoutWrapper>
                    {page}
                </ClientLayoutWrapper>
            );
        });
        
        return module;
    },
    setup({ el, App, props }) {
        const root = createRoot(el);

        root.render(
            <CartProvider>
                <WishlistProvider>
                    <App {...props} />
                    <Toaster position="top-right" />
                </WishlistProvider>
            </CartProvider>
        );
    },
    progress: {
        color: '#4B5563',
    },
});

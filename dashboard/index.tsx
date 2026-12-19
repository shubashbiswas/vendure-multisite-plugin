import { defineDashboardExtension } from '@vendure/dashboard';
import { MarketControlPage } from './market-control-page';
import { GeoIpControlPage } from './geoip-control-page';

defineDashboardExtension({
    routes: [
        {
            path: '/markets',
            navMenuItem: {
                sectionId: 'settings',
                id: 'markets',
                title: 'Markets',
                order: 160,
            },
            component: () => <MarketControlPage />,
        },
        {
            path: '/geoip-status',
            navMenuItem: {
                sectionId: 'settings',
                id: 'geoip-status',
                title: 'GeoIP & Routing',
                order: 165,
            },
            component: () => <GeoIpControlPage />,
        },
    ],
});

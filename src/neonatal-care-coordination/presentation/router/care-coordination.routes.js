import CareCoordinationDashboard
    from '../views/care-coordination-dashboard.vue';

import CarePlans
    from '../views/care-plans.vue';

import NeonateDetails
    from '../views/neonate-details.vue';

export default [

    {
        path: '/',
        redirect: '/dashboard'
    },

    {
        path: '/dashboard',
        name: 'care-coordination-dashboard',
        component: CareCoordinationDashboard
    },

    {
        path: '/care-plans',
        name: 'care-plans',
        component: CarePlans
    },

    {
        path: '/care-plans/:id',
        name: 'neonate-details',
        component: NeonateDetails
    }
];
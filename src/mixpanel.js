import mixpanel from 'mixpanel-browser';

mixpanel.init("a708639ebce8f581a4951bc50fb75052", { 
     debug: true,   
     track_pageview: true,
     ignore_dnt: true, 
    });

export default mixpanel;

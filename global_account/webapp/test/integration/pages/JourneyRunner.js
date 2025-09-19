sap.ui.define([
    "sap/fe/test/JourneyRunner",
	"globalaccount/test/integration/pages/OrganizationsSetList",
	"globalaccount/test/integration/pages/OrganizationsSetObjectPage"
], function (JourneyRunner, OrganizationsSetList, OrganizationsSetObjectPage) {
    'use strict';

    var runner = new JourneyRunner({
        launchUrl: sap.ui.require.toUrl('globalaccount') + '/index.html',
        pages: {
			onTheOrganizationsSetList: OrganizationsSetList,
			onTheOrganizationsSetObjectPage: OrganizationsSetObjectPage
        },
        async: true
    });

    return runner;
});


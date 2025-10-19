/**
 * Functions for the Bypass toggle implementation
 *
 * @module js/AU4AdminBypassService
 */

import appCtxSvc from 'js/appCtxService';
import cdm from 'soa/kernel/clientDataModel';
import eventBus from 'js/eventBus';
import viewModelObjectSvc from 'js/viewModelObjectService';
import localStorage from 'js/localStorage';

export let bypassStateFromSoaToBoolean = result => {
    const value = {
        value: result.modelObjects[result.plain[0]].props['fnd0bypassflag'].dbValues[0] === '1'
    };
    return value;
};

// Change the value of awSession in local storage to trigger reload in all tabs
export let reloadTabs = () => {
    const currentAwSession = localStorage.get('awSession');
    localStorage.publish( 'awSession', currentAwSession.endsWith(' ') ? currentAwSession.slice(0, -1) : currentAwSession + ' ' );
    location.reload();
};

// Before Active Workspace 2412 the group object is not loaded into ctx. We need it to determine if bypass should be available
export let init = () => {
    eventBus.subscribe( 'session.updated', () => {
        const awUserSession =  viewModelObjectSvc.createViewModelObject( cdm.getUserSession() );
        const awGroupUid = awUserSession.props.group.dbValue;
        const awGroupModelObject = cdm.getObject( awGroupUid );
        if ( awGroupModelObject ) {
            const group = viewModelObjectSvc.createViewModelObject( awGroupModelObject );
            appCtxSvc.registerCtx( 'group', group );
        }
    } );
};

export default {
    bypassStateFromSoaToBoolean,
    reloadTabs,
    init
};

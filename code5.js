gdjs.Cutscene_323Code = {};
gdjs.Cutscene_323Code.localVariables = [];
gdjs.Cutscene_323Code.idToCallbackMap = new Map();
gdjs.Cutscene_323Code.GDNewVideoObjects1= [];
gdjs.Cutscene_323Code.GDNewVideoObjects2= [];
gdjs.Cutscene_323Code.GDPlayerObjects1= [];
gdjs.Cutscene_323Code.GDPlayerObjects2= [];
gdjs.Cutscene_323Code.GDPlataforma_95951Objects1= [];
gdjs.Cutscene_323Code.GDPlataforma_95951Objects2= [];
gdjs.Cutscene_323Code.GDPlataforma_95952Objects1= [];
gdjs.Cutscene_323Code.GDPlataforma_95952Objects2= [];
gdjs.Cutscene_323Code.GDPlataforma_95953Objects1= [];
gdjs.Cutscene_323Code.GDPlataforma_95953Objects2= [];
gdjs.Cutscene_323Code.GDPlataforma_95954Objects1= [];
gdjs.Cutscene_323Code.GDPlataforma_95954Objects2= [];
gdjs.Cutscene_323Code.GDEscadaObjects1= [];
gdjs.Cutscene_323Code.GDEscadaObjects2= [];
gdjs.Cutscene_323Code.GDEngrenagenObjects1= [];
gdjs.Cutscene_323Code.GDEngrenagenObjects2= [];
gdjs.Cutscene_323Code.GDPlataforma_95955Objects1= [];
gdjs.Cutscene_323Code.GDPlataforma_95955Objects2= [];


gdjs.Cutscene_323Code.asyncCallback10775356 = function (runtimeScene, asyncObjectsList) {
asyncObjectsList.restoreLocalVariablesContainers(gdjs.Cutscene_323Code.localVariables);
{gdjs.evtTools.runtimeScene.replaceScene(runtimeScene, "Fase 3", false);
}
gdjs.Cutscene_323Code.localVariables.length = 0;
}
gdjs.Cutscene_323Code.idToCallbackMap.set(10775356, gdjs.Cutscene_323Code.asyncCallback10775356);
gdjs.Cutscene_323Code.eventsList0 = function(runtimeScene) {

{


{
{
const asyncObjectsList = new gdjs.LongLivedObjectsList();
asyncObjectsList.backupLocalVariablesContainers(gdjs.Cutscene_323Code.localVariables);
runtimeScene.getAsyncTasksManager().addTask(gdjs.evtTools.runtimeScene.wait(10), (runtimeScene) => (gdjs.Cutscene_323Code.asyncCallback10775356(runtimeScene, asyncObjectsList)), 10775356, asyncObjectsList);
}
}

}


};gdjs.Cutscene_323Code.eventsList1 = function(runtimeScene) {

{


let isConditionTrue_0 = false;
isConditionTrue_0 = false;
isConditionTrue_0 = gdjs.evtTools.runtimeScene.sceneJustBegins(runtimeScene);
if (isConditionTrue_0) {
gdjs.copyArray(runtimeScene.getObjects("NewVideo"), gdjs.Cutscene_323Code.GDNewVideoObjects1);
{for(var i = 0, len = gdjs.Cutscene_323Code.GDNewVideoObjects1.length ;i < len;++i) {
    gdjs.Cutscene_323Code.GDNewVideoObjects1[i].play();
}
}

{ //Subevents
gdjs.Cutscene_323Code.eventsList0(runtimeScene);} //End of subevents
}

}


{


let isConditionTrue_0 = false;
{
}

}


};

gdjs.Cutscene_323Code.func = function(runtimeScene) {
runtimeScene.getOnceTriggers().startNewFrame();

gdjs.Cutscene_323Code.GDNewVideoObjects1.length = 0;
gdjs.Cutscene_323Code.GDNewVideoObjects2.length = 0;
gdjs.Cutscene_323Code.GDPlayerObjects1.length = 0;
gdjs.Cutscene_323Code.GDPlayerObjects2.length = 0;
gdjs.Cutscene_323Code.GDPlataforma_95951Objects1.length = 0;
gdjs.Cutscene_323Code.GDPlataforma_95951Objects2.length = 0;
gdjs.Cutscene_323Code.GDPlataforma_95952Objects1.length = 0;
gdjs.Cutscene_323Code.GDPlataforma_95952Objects2.length = 0;
gdjs.Cutscene_323Code.GDPlataforma_95953Objects1.length = 0;
gdjs.Cutscene_323Code.GDPlataforma_95953Objects2.length = 0;
gdjs.Cutscene_323Code.GDPlataforma_95954Objects1.length = 0;
gdjs.Cutscene_323Code.GDPlataforma_95954Objects2.length = 0;
gdjs.Cutscene_323Code.GDEscadaObjects1.length = 0;
gdjs.Cutscene_323Code.GDEscadaObjects2.length = 0;
gdjs.Cutscene_323Code.GDEngrenagenObjects1.length = 0;
gdjs.Cutscene_323Code.GDEngrenagenObjects2.length = 0;
gdjs.Cutscene_323Code.GDPlataforma_95955Objects1.length = 0;
gdjs.Cutscene_323Code.GDPlataforma_95955Objects2.length = 0;

gdjs.Cutscene_323Code.eventsList1(runtimeScene);
gdjs.Cutscene_323Code.GDNewVideoObjects1.length = 0;
gdjs.Cutscene_323Code.GDNewVideoObjects2.length = 0;
gdjs.Cutscene_323Code.GDPlayerObjects1.length = 0;
gdjs.Cutscene_323Code.GDPlayerObjects2.length = 0;
gdjs.Cutscene_323Code.GDPlataforma_95951Objects1.length = 0;
gdjs.Cutscene_323Code.GDPlataforma_95951Objects2.length = 0;
gdjs.Cutscene_323Code.GDPlataforma_95952Objects1.length = 0;
gdjs.Cutscene_323Code.GDPlataforma_95952Objects2.length = 0;
gdjs.Cutscene_323Code.GDPlataforma_95953Objects1.length = 0;
gdjs.Cutscene_323Code.GDPlataforma_95953Objects2.length = 0;
gdjs.Cutscene_323Code.GDPlataforma_95954Objects1.length = 0;
gdjs.Cutscene_323Code.GDPlataforma_95954Objects2.length = 0;
gdjs.Cutscene_323Code.GDEscadaObjects1.length = 0;
gdjs.Cutscene_323Code.GDEscadaObjects2.length = 0;
gdjs.Cutscene_323Code.GDEngrenagenObjects1.length = 0;
gdjs.Cutscene_323Code.GDEngrenagenObjects2.length = 0;
gdjs.Cutscene_323Code.GDPlataforma_95955Objects1.length = 0;
gdjs.Cutscene_323Code.GDPlataforma_95955Objects2.length = 0;


return;

}

gdjs['Cutscene_323Code'] = gdjs.Cutscene_323Code;

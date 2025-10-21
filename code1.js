gdjs.Cutscene_321Code = {};
gdjs.Cutscene_321Code.localVariables = [];
gdjs.Cutscene_321Code.idToCallbackMap = new Map();
gdjs.Cutscene_321Code.GDNewSpriteObjects1= [];
gdjs.Cutscene_321Code.GDNewSpriteObjects2= [];
gdjs.Cutscene_321Code.GDNewVideoObjects1= [];
gdjs.Cutscene_321Code.GDNewVideoObjects2= [];
gdjs.Cutscene_321Code.GDPlayerObjects1= [];
gdjs.Cutscene_321Code.GDPlayerObjects2= [];
gdjs.Cutscene_321Code.GDPlataforma_95951Objects1= [];
gdjs.Cutscene_321Code.GDPlataforma_95951Objects2= [];
gdjs.Cutscene_321Code.GDPlataforma_95952Objects1= [];
gdjs.Cutscene_321Code.GDPlataforma_95952Objects2= [];
gdjs.Cutscene_321Code.GDPlataforma_95953Objects1= [];
gdjs.Cutscene_321Code.GDPlataforma_95953Objects2= [];
gdjs.Cutscene_321Code.GDPlataforma_95954Objects1= [];
gdjs.Cutscene_321Code.GDPlataforma_95954Objects2= [];
gdjs.Cutscene_321Code.GDEscadaObjects1= [];
gdjs.Cutscene_321Code.GDEscadaObjects2= [];
gdjs.Cutscene_321Code.GDEngrenagenObjects1= [];
gdjs.Cutscene_321Code.GDEngrenagenObjects2= [];
gdjs.Cutscene_321Code.GDPlataforma_95955Objects1= [];
gdjs.Cutscene_321Code.GDPlataforma_95955Objects2= [];


gdjs.Cutscene_321Code.asyncCallback7494052 = function (runtimeScene, asyncObjectsList) {
asyncObjectsList.restoreLocalVariablesContainers(gdjs.Cutscene_321Code.localVariables);
{gdjs.evtTools.runtimeScene.replaceScene(runtimeScene, "Fase 1", false);
}
gdjs.Cutscene_321Code.localVariables.length = 0;
}
gdjs.Cutscene_321Code.idToCallbackMap.set(7494052, gdjs.Cutscene_321Code.asyncCallback7494052);
gdjs.Cutscene_321Code.eventsList0 = function(runtimeScene) {

{


{
{
const asyncObjectsList = new gdjs.LongLivedObjectsList();
asyncObjectsList.backupLocalVariablesContainers(gdjs.Cutscene_321Code.localVariables);
runtimeScene.getAsyncTasksManager().addTask(gdjs.evtTools.runtimeScene.wait(10), (runtimeScene) => (gdjs.Cutscene_321Code.asyncCallback7494052(runtimeScene, asyncObjectsList)), 7494052, asyncObjectsList);
}
}

}


};gdjs.Cutscene_321Code.eventsList1 = function(runtimeScene) {

{


let isConditionTrue_0 = false;
isConditionTrue_0 = false;
isConditionTrue_0 = gdjs.evtTools.runtimeScene.sceneJustBegins(runtimeScene);
if (isConditionTrue_0) {
gdjs.copyArray(runtimeScene.getObjects("NewVideo"), gdjs.Cutscene_321Code.GDNewVideoObjects1);
{for(var i = 0, len = gdjs.Cutscene_321Code.GDNewVideoObjects1.length ;i < len;++i) {
    gdjs.Cutscene_321Code.GDNewVideoObjects1[i].play();
}
}

{ //Subevents
gdjs.Cutscene_321Code.eventsList0(runtimeScene);} //End of subevents
}

}


};

gdjs.Cutscene_321Code.func = function(runtimeScene) {
runtimeScene.getOnceTriggers().startNewFrame();

gdjs.Cutscene_321Code.GDNewSpriteObjects1.length = 0;
gdjs.Cutscene_321Code.GDNewSpriteObjects2.length = 0;
gdjs.Cutscene_321Code.GDNewVideoObjects1.length = 0;
gdjs.Cutscene_321Code.GDNewVideoObjects2.length = 0;
gdjs.Cutscene_321Code.GDPlayerObjects1.length = 0;
gdjs.Cutscene_321Code.GDPlayerObjects2.length = 0;
gdjs.Cutscene_321Code.GDPlataforma_95951Objects1.length = 0;
gdjs.Cutscene_321Code.GDPlataforma_95951Objects2.length = 0;
gdjs.Cutscene_321Code.GDPlataforma_95952Objects1.length = 0;
gdjs.Cutscene_321Code.GDPlataforma_95952Objects2.length = 0;
gdjs.Cutscene_321Code.GDPlataforma_95953Objects1.length = 0;
gdjs.Cutscene_321Code.GDPlataforma_95953Objects2.length = 0;
gdjs.Cutscene_321Code.GDPlataforma_95954Objects1.length = 0;
gdjs.Cutscene_321Code.GDPlataforma_95954Objects2.length = 0;
gdjs.Cutscene_321Code.GDEscadaObjects1.length = 0;
gdjs.Cutscene_321Code.GDEscadaObjects2.length = 0;
gdjs.Cutscene_321Code.GDEngrenagenObjects1.length = 0;
gdjs.Cutscene_321Code.GDEngrenagenObjects2.length = 0;
gdjs.Cutscene_321Code.GDPlataforma_95955Objects1.length = 0;
gdjs.Cutscene_321Code.GDPlataforma_95955Objects2.length = 0;

gdjs.Cutscene_321Code.eventsList1(runtimeScene);
gdjs.Cutscene_321Code.GDNewSpriteObjects1.length = 0;
gdjs.Cutscene_321Code.GDNewSpriteObjects2.length = 0;
gdjs.Cutscene_321Code.GDNewVideoObjects1.length = 0;
gdjs.Cutscene_321Code.GDNewVideoObjects2.length = 0;
gdjs.Cutscene_321Code.GDPlayerObjects1.length = 0;
gdjs.Cutscene_321Code.GDPlayerObjects2.length = 0;
gdjs.Cutscene_321Code.GDPlataforma_95951Objects1.length = 0;
gdjs.Cutscene_321Code.GDPlataforma_95951Objects2.length = 0;
gdjs.Cutscene_321Code.GDPlataforma_95952Objects1.length = 0;
gdjs.Cutscene_321Code.GDPlataforma_95952Objects2.length = 0;
gdjs.Cutscene_321Code.GDPlataforma_95953Objects1.length = 0;
gdjs.Cutscene_321Code.GDPlataforma_95953Objects2.length = 0;
gdjs.Cutscene_321Code.GDPlataforma_95954Objects1.length = 0;
gdjs.Cutscene_321Code.GDPlataforma_95954Objects2.length = 0;
gdjs.Cutscene_321Code.GDEscadaObjects1.length = 0;
gdjs.Cutscene_321Code.GDEscadaObjects2.length = 0;
gdjs.Cutscene_321Code.GDEngrenagenObjects1.length = 0;
gdjs.Cutscene_321Code.GDEngrenagenObjects2.length = 0;
gdjs.Cutscene_321Code.GDPlataforma_95955Objects1.length = 0;
gdjs.Cutscene_321Code.GDPlataforma_95955Objects2.length = 0;


return;

}

gdjs['Cutscene_321Code'] = gdjs.Cutscene_321Code;

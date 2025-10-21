gdjs.Fase_322Code = {};
gdjs.Fase_322Code.localVariables = [];
gdjs.Fase_322Code.idToCallbackMap = new Map();
gdjs.Fase_322Code.GDNewSpriteObjects1= [];
gdjs.Fase_322Code.GDNewSpriteObjects2= [];
gdjs.Fase_322Code.GDNewSpriteObjects3= [];
gdjs.Fase_322Code.GDEngrenagem_9595Objects1= [];
gdjs.Fase_322Code.GDEngrenagem_9595Objects2= [];
gdjs.Fase_322Code.GDEngrenagem_9595Objects3= [];
gdjs.Fase_322Code.GDRoboObjects1= [];
gdjs.Fase_322Code.GDRoboObjects2= [];
gdjs.Fase_322Code.GDRoboObjects3= [];
gdjs.Fase_322Code.GDNewSprite2Objects1= [];
gdjs.Fase_322Code.GDNewSprite2Objects2= [];
gdjs.Fase_322Code.GDNewSprite2Objects3= [];
gdjs.Fase_322Code.GDMaquina_9595do_9595tempo_95952Objects1= [];
gdjs.Fase_322Code.GDMaquina_9595do_9595tempo_95952Objects2= [];
gdjs.Fase_322Code.GDMaquina_9595do_9595tempo_95952Objects3= [];
gdjs.Fase_322Code.GDMaquina_9595do_9595tempo_95953Objects1= [];
gdjs.Fase_322Code.GDMaquina_9595do_9595tempo_95953Objects2= [];
gdjs.Fase_322Code.GDMaquina_9595do_9595tempo_95953Objects3= [];
gdjs.Fase_322Code.GDMaquina_9595do_9595tempoObjects1= [];
gdjs.Fase_322Code.GDMaquina_9595do_9595tempoObjects2= [];
gdjs.Fase_322Code.GDMaquina_9595do_9595tempoObjects3= [];
gdjs.Fase_322Code.GDPlayerObjects1= [];
gdjs.Fase_322Code.GDPlayerObjects2= [];
gdjs.Fase_322Code.GDPlayerObjects3= [];
gdjs.Fase_322Code.GDPlataforma_95951Objects1= [];
gdjs.Fase_322Code.GDPlataforma_95951Objects2= [];
gdjs.Fase_322Code.GDPlataforma_95951Objects3= [];
gdjs.Fase_322Code.GDPlataforma_95952Objects1= [];
gdjs.Fase_322Code.GDPlataforma_95952Objects2= [];
gdjs.Fase_322Code.GDPlataforma_95952Objects3= [];
gdjs.Fase_322Code.GDPlataforma_95953Objects1= [];
gdjs.Fase_322Code.GDPlataforma_95953Objects2= [];
gdjs.Fase_322Code.GDPlataforma_95953Objects3= [];
gdjs.Fase_322Code.GDPlataforma_95954Objects1= [];
gdjs.Fase_322Code.GDPlataforma_95954Objects2= [];
gdjs.Fase_322Code.GDPlataforma_95954Objects3= [];
gdjs.Fase_322Code.GDEscadaObjects1= [];
gdjs.Fase_322Code.GDEscadaObjects2= [];
gdjs.Fase_322Code.GDEscadaObjects3= [];
gdjs.Fase_322Code.GDEngrenagenObjects1= [];
gdjs.Fase_322Code.GDEngrenagenObjects2= [];
gdjs.Fase_322Code.GDEngrenagenObjects3= [];
gdjs.Fase_322Code.GDPlataforma_95955Objects1= [];
gdjs.Fase_322Code.GDPlataforma_95955Objects2= [];
gdjs.Fase_322Code.GDPlataforma_95955Objects3= [];


gdjs.Fase_322Code.mapOfGDgdjs_9546Fase_9595322Code_9546GDPlayerObjects1Objects = Hashtable.newFrom({"Player": gdjs.Fase_322Code.GDPlayerObjects1});
gdjs.Fase_322Code.mapOfGDgdjs_9546Fase_9595322Code_9546GDEngrenagem_95959595Objects1Objects = Hashtable.newFrom({"Engrenagem_": gdjs.Fase_322Code.GDEngrenagem_9595Objects1});
gdjs.Fase_322Code.eventsList0 = function(runtimeScene) {

{

gdjs.copyArray(runtimeScene.getObjects("Plataforma_3"), gdjs.Fase_322Code.GDPlataforma_95953Objects1);
/* Reuse gdjs.Fase_322Code.GDRoboObjects1 */

let isConditionTrue_0 = false;
isConditionTrue_0 = false;
for (var i = 0, k = 0, l = gdjs.Fase_322Code.GDPlataforma_95953Objects1.length;i<l;++i) {
    if ( gdjs.Fase_322Code.GDPlataforma_95953Objects1[i].isCollidingWithPoint((( gdjs.Fase_322Code.GDRoboObjects1.length === 0 ) ? 0 :gdjs.Fase_322Code.GDRoboObjects1[0].getPointX("Checker")), (( gdjs.Fase_322Code.GDRoboObjects1.length === 0 ) ? 0 :gdjs.Fase_322Code.GDRoboObjects1[0].getPointY("Checker"))) ) {
        isConditionTrue_0 = true;
        gdjs.Fase_322Code.GDPlataforma_95953Objects1[k] = gdjs.Fase_322Code.GDPlataforma_95953Objects1[i];
        ++k;
    }
}
gdjs.Fase_322Code.GDPlataforma_95953Objects1.length = k;
if (isConditionTrue_0) {
/* Reuse gdjs.Fase_322Code.GDRoboObjects1 */
{for(var i = 0, len = gdjs.Fase_322Code.GDRoboObjects1.length ;i < len;++i) {
    gdjs.Fase_322Code.GDRoboObjects1[i].getBehavior("Flippable").flipX(false);
}
}
}

}


};gdjs.Fase_322Code.eventsList1 = function(runtimeScene) {

{

gdjs.copyArray(runtimeScene.getObjects("Plataforma_3"), gdjs.Fase_322Code.GDPlataforma_95953Objects1);
/* Reuse gdjs.Fase_322Code.GDRoboObjects1 */

let isConditionTrue_0 = false;
isConditionTrue_0 = false;
for (var i = 0, k = 0, l = gdjs.Fase_322Code.GDPlataforma_95953Objects1.length;i<l;++i) {
    if ( gdjs.Fase_322Code.GDPlataforma_95953Objects1[i].isCollidingWithPoint((( gdjs.Fase_322Code.GDRoboObjects1.length === 0 ) ? 0 :gdjs.Fase_322Code.GDRoboObjects1[0].getPointX("Checker")), (( gdjs.Fase_322Code.GDRoboObjects1.length === 0 ) ? 0 :gdjs.Fase_322Code.GDRoboObjects1[0].getPointY("Checker"))) ) {
        isConditionTrue_0 = true;
        gdjs.Fase_322Code.GDPlataforma_95953Objects1[k] = gdjs.Fase_322Code.GDPlataforma_95953Objects1[i];
        ++k;
    }
}
gdjs.Fase_322Code.GDPlataforma_95953Objects1.length = k;
if (isConditionTrue_0) {
/* Reuse gdjs.Fase_322Code.GDRoboObjects1 */
{for(var i = 0, len = gdjs.Fase_322Code.GDRoboObjects1.length ;i < len;++i) {
    gdjs.Fase_322Code.GDRoboObjects1[i].getBehavior("Flippable").flipX(true);
}
}
}

}


};gdjs.Fase_322Code.mapOfGDgdjs_9546Fase_9595322Code_9546GDPlayerObjects1Objects = Hashtable.newFrom({"Player": gdjs.Fase_322Code.GDPlayerObjects1});
gdjs.Fase_322Code.mapOfGDgdjs_9546Fase_9595322Code_9546GDRoboObjects1Objects = Hashtable.newFrom({"Robo": gdjs.Fase_322Code.GDRoboObjects1});
gdjs.Fase_322Code.asyncCallback14826076 = function (runtimeScene, asyncObjectsList) {
asyncObjectsList.restoreLocalVariablesContainers(gdjs.Fase_322Code.localVariables);
gdjs.copyArray(asyncObjectsList.getObjects("Player"), gdjs.Fase_322Code.GDPlayerObjects2);

{for(var i = 0, len = gdjs.Fase_322Code.GDPlayerObjects2.length ;i < len;++i) {
    gdjs.Fase_322Code.GDPlayerObjects2[i].deleteFromScene(runtimeScene);
}
}
{gdjs.evtTools.runtimeScene.replaceScene(runtimeScene, "fase 3", false);
}
gdjs.Fase_322Code.localVariables.length = 0;
}
gdjs.Fase_322Code.idToCallbackMap.set(14826076, gdjs.Fase_322Code.asyncCallback14826076);
gdjs.Fase_322Code.eventsList2 = function(runtimeScene) {

{


{
{
const asyncObjectsList = new gdjs.LongLivedObjectsList();
asyncObjectsList.backupLocalVariablesContainers(gdjs.Fase_322Code.localVariables);
for (const obj of gdjs.Fase_322Code.GDPlayerObjects1) asyncObjectsList.addObject("Player", obj);
runtimeScene.getAsyncTasksManager().addTask(gdjs.evtTools.runtimeScene.wait(1), (runtimeScene) => (gdjs.Fase_322Code.asyncCallback14826076(runtimeScene, asyncObjectsList)), 14826076, asyncObjectsList);
}
}

}


};gdjs.Fase_322Code.mapOfGDgdjs_9546Fase_9595322Code_9546GDPlayerObjects1Objects = Hashtable.newFrom({"Player": gdjs.Fase_322Code.GDPlayerObjects1});
gdjs.Fase_322Code.mapOfGDgdjs_9546Fase_9595322Code_9546GDMaquina_95959595do_95959595tempoObjects1Objects = Hashtable.newFrom({"Maquina_do_tempo": gdjs.Fase_322Code.GDMaquina_9595do_9595tempoObjects1});
gdjs.Fase_322Code.asyncCallback14828484 = function (runtimeScene, asyncObjectsList) {
asyncObjectsList.restoreLocalVariablesContainers(gdjs.Fase_322Code.localVariables);
gdjs.copyArray(runtimeScene.getObjects("Maquina_do_tempo_3"), gdjs.Fase_322Code.GDMaquina_9595do_9595tempo_95953Objects3);
{for(var i = 0, len = gdjs.Fase_322Code.GDMaquina_9595do_9595tempo_95953Objects3.length ;i < len;++i) {
    gdjs.Fase_322Code.GDMaquina_9595do_9595tempo_95953Objects3[i].hide();
}
}
gdjs.Fase_322Code.localVariables.length = 0;
}
gdjs.Fase_322Code.idToCallbackMap.set(14828484, gdjs.Fase_322Code.asyncCallback14828484);
gdjs.Fase_322Code.eventsList3 = function(runtimeScene, asyncObjectsList) {

{


{
const parentAsyncObjectsList = asyncObjectsList;
{
const asyncObjectsList = gdjs.LongLivedObjectsList.from(parentAsyncObjectsList);
asyncObjectsList.backupLocalVariablesContainers(gdjs.Fase_322Code.localVariables);
runtimeScene.getAsyncTasksManager().addTask(gdjs.evtTools.runtimeScene.wait(0), (runtimeScene) => (gdjs.Fase_322Code.asyncCallback14828484(runtimeScene, asyncObjectsList)), 14828484, asyncObjectsList);
}
}

}


};gdjs.Fase_322Code.asyncCallback14828412 = function (runtimeScene, asyncObjectsList) {
asyncObjectsList.restoreLocalVariablesContainers(gdjs.Fase_322Code.localVariables);
gdjs.copyArray(runtimeScene.getObjects("Maquina_do_tempo_2"), gdjs.Fase_322Code.GDMaquina_9595do_9595tempo_95952Objects2);
{for(var i = 0, len = gdjs.Fase_322Code.GDMaquina_9595do_9595tempo_95952Objects2.length ;i < len;++i) {
    gdjs.Fase_322Code.GDMaquina_9595do_9595tempo_95952Objects2[i].hide(false);
}
}

{ //Subevents
gdjs.Fase_322Code.eventsList3(runtimeScene, asyncObjectsList);} //End of subevents
gdjs.Fase_322Code.localVariables.length = 0;
}
gdjs.Fase_322Code.idToCallbackMap.set(14828412, gdjs.Fase_322Code.asyncCallback14828412);
gdjs.Fase_322Code.eventsList4 = function(runtimeScene) {

{


{
{
const asyncObjectsList = new gdjs.LongLivedObjectsList();
asyncObjectsList.backupLocalVariablesContainers(gdjs.Fase_322Code.localVariables);
runtimeScene.getAsyncTasksManager().addTask(gdjs.evtTools.runtimeScene.wait(2.5), (runtimeScene) => (gdjs.Fase_322Code.asyncCallback14828412(runtimeScene, asyncObjectsList)), 14828412, asyncObjectsList);
}
}

}


};gdjs.Fase_322Code.mapOfGDgdjs_9546Fase_9595322Code_9546GDPlayerObjects1Objects = Hashtable.newFrom({"Player": gdjs.Fase_322Code.GDPlayerObjects1});
gdjs.Fase_322Code.mapOfGDgdjs_9546Fase_9595322Code_9546GDMaquina_95959595do_95959595tempo_959595953Objects1Objects = Hashtable.newFrom({"Maquina_do_tempo_3": gdjs.Fase_322Code.GDMaquina_9595do_9595tempo_95953Objects1});
gdjs.Fase_322Code.asyncCallback14829964 = function (runtimeScene, asyncObjectsList) {
asyncObjectsList.restoreLocalVariablesContainers(gdjs.Fase_322Code.localVariables);
{gdjs.evtTools.runtimeScene.replaceScene(runtimeScene, "Cutscene 3", false);
}
gdjs.Fase_322Code.localVariables.length = 0;
}
gdjs.Fase_322Code.idToCallbackMap.set(14829964, gdjs.Fase_322Code.asyncCallback14829964);
gdjs.Fase_322Code.eventsList5 = function(runtimeScene, asyncObjectsList) {

{


{
const parentAsyncObjectsList = asyncObjectsList;
{
const asyncObjectsList = gdjs.LongLivedObjectsList.from(parentAsyncObjectsList);
asyncObjectsList.backupLocalVariablesContainers(gdjs.Fase_322Code.localVariables);
runtimeScene.getAsyncTasksManager().addTask(gdjs.evtTools.runtimeScene.wait(3), (runtimeScene) => (gdjs.Fase_322Code.asyncCallback14829964(runtimeScene, asyncObjectsList)), 14829964, asyncObjectsList);
}
}

}


};gdjs.Fase_322Code.asyncCallback14829644 = function (runtimeScene, asyncObjectsList) {
asyncObjectsList.restoreLocalVariablesContainers(gdjs.Fase_322Code.localVariables);
gdjs.copyArray(asyncObjectsList.getObjects("Player"), gdjs.Fase_322Code.GDPlayerObjects2);

{for(var i = 0, len = gdjs.Fase_322Code.GDPlayerObjects2.length ;i < len;++i) {
    gdjs.Fase_322Code.GDPlayerObjects2[i].deleteFromScene(runtimeScene);
}
}

{ //Subevents
gdjs.Fase_322Code.eventsList5(runtimeScene, asyncObjectsList);} //End of subevents
gdjs.Fase_322Code.localVariables.length = 0;
}
gdjs.Fase_322Code.idToCallbackMap.set(14829644, gdjs.Fase_322Code.asyncCallback14829644);
gdjs.Fase_322Code.eventsList6 = function(runtimeScene) {

{


{
{
const asyncObjectsList = new gdjs.LongLivedObjectsList();
asyncObjectsList.backupLocalVariablesContainers(gdjs.Fase_322Code.localVariables);
for (const obj of gdjs.Fase_322Code.GDPlayerObjects1) asyncObjectsList.addObject("Player", obj);
runtimeScene.getAsyncTasksManager().addTask(gdjs.evtTools.runtimeScene.wait(1.5), (runtimeScene) => (gdjs.Fase_322Code.asyncCallback14829644(runtimeScene, asyncObjectsList)), 14829644, asyncObjectsList);
}
}

}


};gdjs.Fase_322Code.mapOfGDgdjs_9546Fase_9595322Code_9546GDPlayerObjects1Objects = Hashtable.newFrom({"Player": gdjs.Fase_322Code.GDPlayerObjects1});
gdjs.Fase_322Code.mapOfGDgdjs_9546Fase_9595322Code_9546GDRoboObjects1Objects = Hashtable.newFrom({"Robo": gdjs.Fase_322Code.GDRoboObjects1});
gdjs.Fase_322Code.asyncCallback14530436 = function (runtimeScene, asyncObjectsList) {
asyncObjectsList.restoreLocalVariablesContainers(gdjs.Fase_322Code.localVariables);
gdjs.copyArray(asyncObjectsList.getObjects("Player"), gdjs.Fase_322Code.GDPlayerObjects2);

{for(var i = 0, len = gdjs.Fase_322Code.GDPlayerObjects2.length ;i < len;++i) {
    gdjs.Fase_322Code.GDPlayerObjects2[i].deleteFromScene(runtimeScene);
}
}
{gdjs.evtTools.runtimeScene.pushScene(runtimeScene, "Fase 2");
}
gdjs.Fase_322Code.localVariables.length = 0;
}
gdjs.Fase_322Code.idToCallbackMap.set(14530436, gdjs.Fase_322Code.asyncCallback14530436);
gdjs.Fase_322Code.eventsList7 = function(runtimeScene) {

{


{
{
const asyncObjectsList = new gdjs.LongLivedObjectsList();
asyncObjectsList.backupLocalVariablesContainers(gdjs.Fase_322Code.localVariables);
for (const obj of gdjs.Fase_322Code.GDPlayerObjects1) asyncObjectsList.addObject("Player", obj);
runtimeScene.getAsyncTasksManager().addTask(gdjs.evtTools.runtimeScene.wait(2.5), (runtimeScene) => (gdjs.Fase_322Code.asyncCallback14530436(runtimeScene, asyncObjectsList)), 14530436, asyncObjectsList);
}
}

}


};gdjs.Fase_322Code.eventsList8 = function(runtimeScene) {

{


let isConditionTrue_0 = false;
isConditionTrue_0 = false;
isConditionTrue_0 = gdjs.evtTools.runtimeScene.sceneJustBegins(runtimeScene);
if (isConditionTrue_0) {
{gdjs.evtTools.sound.playSound(runtimeScene, "fase2.mp3", true, 40, 1);
}
}

}


{


let isConditionTrue_0 = false;
isConditionTrue_0 = false;
isConditionTrue_0 = gdjs.evtTools.input.isKeyPressed(runtimeScene, "Escape");
if (isConditionTrue_0) {
{gdjs.evtTools.window.setFullScreen(runtimeScene, false, true);
}
}

}


{

gdjs.copyArray(runtimeScene.getObjects("Engrenagem_"), gdjs.Fase_322Code.GDEngrenagem_9595Objects1);
gdjs.copyArray(runtimeScene.getObjects("Player"), gdjs.Fase_322Code.GDPlayerObjects1);

let isConditionTrue_0 = false;
isConditionTrue_0 = false;
isConditionTrue_0 = gdjs.evtTools.object.hitBoxesCollisionTest(gdjs.Fase_322Code.mapOfGDgdjs_9546Fase_9595322Code_9546GDPlayerObjects1Objects, gdjs.Fase_322Code.mapOfGDgdjs_9546Fase_9595322Code_9546GDEngrenagem_95959595Objects1Objects, false, runtimeScene, false);
if (isConditionTrue_0) {
/* Reuse gdjs.Fase_322Code.GDEngrenagem_9595Objects1 */
gdjs.copyArray(runtimeScene.getObjects("Engrenagen"), gdjs.Fase_322Code.GDEngrenagenObjects1);
{for(var i = 0, len = gdjs.Fase_322Code.GDEngrenagem_9595Objects1.length ;i < len;++i) {
    gdjs.Fase_322Code.GDEngrenagem_9595Objects1[i].deleteFromScene(runtimeScene);
}
}
{gdjs.evtTools.sound.playSound(runtimeScene, "metal.mp3", false, 40, 1);
}
{runtimeScene.getScene().getVariables().getFromIndex(0).add(1);
}
{for(var i = 0, len = gdjs.Fase_322Code.GDEngrenagenObjects1.length ;i < len;++i) {
    gdjs.Fase_322Code.GDEngrenagenObjects1[i].getBehavior("Text").setText("Engrenagens: " + runtimeScene.getScene().getVariables().getFromIndex(0).getAsString());
}
}
}

}


{

gdjs.copyArray(runtimeScene.getObjects("Robo"), gdjs.Fase_322Code.GDRoboObjects1);

let isConditionTrue_0 = false;
isConditionTrue_0 = false;
for (var i = 0, k = 0, l = gdjs.Fase_322Code.GDRoboObjects1.length;i<l;++i) {
    if ( gdjs.Fase_322Code.GDRoboObjects1[i].getBehavior("Flippable").isFlippedX() ) {
        isConditionTrue_0 = true;
        gdjs.Fase_322Code.GDRoboObjects1[k] = gdjs.Fase_322Code.GDRoboObjects1[i];
        ++k;
    }
}
gdjs.Fase_322Code.GDRoboObjects1.length = k;
if (isConditionTrue_0) {
/* Reuse gdjs.Fase_322Code.GDRoboObjects1 */
{for(var i = 0, len = gdjs.Fase_322Code.GDRoboObjects1.length ;i < len;++i) {
    gdjs.Fase_322Code.GDRoboObjects1[i].getBehavior("PlatformerObject").simulateRightKey();
}
}

{ //Subevents
gdjs.Fase_322Code.eventsList0(runtimeScene);} //End of subevents
}

}


{

gdjs.copyArray(runtimeScene.getObjects("Robo"), gdjs.Fase_322Code.GDRoboObjects1);

let isConditionTrue_0 = false;
isConditionTrue_0 = false;
for (var i = 0, k = 0, l = gdjs.Fase_322Code.GDRoboObjects1.length;i<l;++i) {
    if ( !(gdjs.Fase_322Code.GDRoboObjects1[i].getBehavior("Flippable").isFlippedX()) ) {
        isConditionTrue_0 = true;
        gdjs.Fase_322Code.GDRoboObjects1[k] = gdjs.Fase_322Code.GDRoboObjects1[i];
        ++k;
    }
}
gdjs.Fase_322Code.GDRoboObjects1.length = k;
if (isConditionTrue_0) {
/* Reuse gdjs.Fase_322Code.GDRoboObjects1 */
{for(var i = 0, len = gdjs.Fase_322Code.GDRoboObjects1.length ;i < len;++i) {
    gdjs.Fase_322Code.GDRoboObjects1[i].getBehavior("PlatformerObject").simulateLeftKey();
}
}

{ //Subevents
gdjs.Fase_322Code.eventsList1(runtimeScene);} //End of subevents
}

}


{

gdjs.copyArray(runtimeScene.getObjects("Player"), gdjs.Fase_322Code.GDPlayerObjects1);
gdjs.copyArray(runtimeScene.getObjects("Robo"), gdjs.Fase_322Code.GDRoboObjects1);

let isConditionTrue_0 = false;
isConditionTrue_0 = false;
isConditionTrue_0 = gdjs.evtTools.object.hitBoxesCollisionTest(gdjs.Fase_322Code.mapOfGDgdjs_9546Fase_9595322Code_9546GDPlayerObjects1Objects, gdjs.Fase_322Code.mapOfGDgdjs_9546Fase_9595322Code_9546GDRoboObjects1Objects, false, runtimeScene, false);
if (isConditionTrue_0) {
isConditionTrue_0 = false;
{isConditionTrue_0 = runtimeScene.getOnceTriggers().triggerOnce(14825484);
}
}
if (isConditionTrue_0) {
/* Reuse gdjs.Fase_322Code.GDPlayerObjects1 */
{for(var i = 0, len = gdjs.Fase_322Code.GDPlayerObjects1.length ;i < len;++i) {
    gdjs.Fase_322Code.GDPlayerObjects1[i].activateBehavior("PlatformerObject", false);
}
}
{for(var i = 0, len = gdjs.Fase_322Code.GDPlayerObjects1.length ;i < len;++i) {
    gdjs.Fase_322Code.GDPlayerObjects1[i].getBehavior("Animation").setAnimationName("Death");
}
}

{ //Subevents
gdjs.Fase_322Code.eventsList2(runtimeScene);} //End of subevents
}

}


{



}


{

gdjs.copyArray(runtimeScene.getObjects("Maquina_do_tempo"), gdjs.Fase_322Code.GDMaquina_9595do_9595tempoObjects1);
gdjs.copyArray(runtimeScene.getObjects("Player"), gdjs.Fase_322Code.GDPlayerObjects1);

let isConditionTrue_0 = false;
isConditionTrue_0 = false;
isConditionTrue_0 = gdjs.evtTools.object.hitBoxesCollisionTest(gdjs.Fase_322Code.mapOfGDgdjs_9546Fase_9595322Code_9546GDPlayerObjects1Objects, gdjs.Fase_322Code.mapOfGDgdjs_9546Fase_9595322Code_9546GDMaquina_95959595do_95959595tempoObjects1Objects, false, runtimeScene, false);
if (isConditionTrue_0) {
isConditionTrue_0 = false;
{let isConditionTrue_1 = false;
isConditionTrue_0 = false;
{
{isConditionTrue_1 = (runtimeScene.getScene().getVariables().getFromIndex(0).getAsNumber() == 3);
}
if(isConditionTrue_1) {
    isConditionTrue_0 = true;
}
}
{
}
}
}
if (isConditionTrue_0) {
/* Reuse gdjs.Fase_322Code.GDMaquina_9595do_9595tempoObjects1 */
{for(var i = 0, len = gdjs.Fase_322Code.GDMaquina_9595do_9595tempoObjects1.length ;i < len;++i) {
    gdjs.Fase_322Code.GDMaquina_9595do_9595tempoObjects1[i].deleteFromScene(runtimeScene);
}
}

{ //Subevents
gdjs.Fase_322Code.eventsList4(runtimeScene);} //End of subevents
}

}


{

gdjs.copyArray(runtimeScene.getObjects("Maquina_do_tempo_3"), gdjs.Fase_322Code.GDMaquina_9595do_9595tempo_95953Objects1);
gdjs.copyArray(runtimeScene.getObjects("Player"), gdjs.Fase_322Code.GDPlayerObjects1);

let isConditionTrue_0 = false;
isConditionTrue_0 = false;
isConditionTrue_0 = gdjs.evtTools.object.hitBoxesCollisionTest(gdjs.Fase_322Code.mapOfGDgdjs_9546Fase_9595322Code_9546GDPlayerObjects1Objects, gdjs.Fase_322Code.mapOfGDgdjs_9546Fase_9595322Code_9546GDMaquina_95959595do_95959595tempo_959595953Objects1Objects, false, runtimeScene, false);
if (isConditionTrue_0) {
isConditionTrue_0 = false;
{isConditionTrue_0 = (runtimeScene.getScene().getVariables().getFromIndex(0).getAsNumber() == 3);
}
}
if (isConditionTrue_0) {

{ //Subevents
gdjs.Fase_322Code.eventsList6(runtimeScene);} //End of subevents
}

}


{

gdjs.copyArray(runtimeScene.getObjects("Player"), gdjs.Fase_322Code.GDPlayerObjects1);
gdjs.copyArray(runtimeScene.getObjects("Robo"), gdjs.Fase_322Code.GDRoboObjects1);

let isConditionTrue_0 = false;
isConditionTrue_0 = false;
isConditionTrue_0 = gdjs.evtTools.object.hitBoxesCollisionTest(gdjs.Fase_322Code.mapOfGDgdjs_9546Fase_9595322Code_9546GDPlayerObjects1Objects, gdjs.Fase_322Code.mapOfGDgdjs_9546Fase_9595322Code_9546GDRoboObjects1Objects, false, runtimeScene, false);
if (isConditionTrue_0) {
/* Reuse gdjs.Fase_322Code.GDPlayerObjects1 */
{for(var i = 0, len = gdjs.Fase_322Code.GDPlayerObjects1.length ;i < len;++i) {
    gdjs.Fase_322Code.GDPlayerObjects1[i].getBehavior("Animation").setAnimationName("Death");
}
}

{ //Subevents
gdjs.Fase_322Code.eventsList7(runtimeScene);} //End of subevents
}

}


{


let isConditionTrue_0 = false;
{
}

}


};

gdjs.Fase_322Code.func = function(runtimeScene) {
runtimeScene.getOnceTriggers().startNewFrame();

gdjs.Fase_322Code.GDNewSpriteObjects1.length = 0;
gdjs.Fase_322Code.GDNewSpriteObjects2.length = 0;
gdjs.Fase_322Code.GDNewSpriteObjects3.length = 0;
gdjs.Fase_322Code.GDEngrenagem_9595Objects1.length = 0;
gdjs.Fase_322Code.GDEngrenagem_9595Objects2.length = 0;
gdjs.Fase_322Code.GDEngrenagem_9595Objects3.length = 0;
gdjs.Fase_322Code.GDRoboObjects1.length = 0;
gdjs.Fase_322Code.GDRoboObjects2.length = 0;
gdjs.Fase_322Code.GDRoboObjects3.length = 0;
gdjs.Fase_322Code.GDNewSprite2Objects1.length = 0;
gdjs.Fase_322Code.GDNewSprite2Objects2.length = 0;
gdjs.Fase_322Code.GDNewSprite2Objects3.length = 0;
gdjs.Fase_322Code.GDMaquina_9595do_9595tempo_95952Objects1.length = 0;
gdjs.Fase_322Code.GDMaquina_9595do_9595tempo_95952Objects2.length = 0;
gdjs.Fase_322Code.GDMaquina_9595do_9595tempo_95952Objects3.length = 0;
gdjs.Fase_322Code.GDMaquina_9595do_9595tempo_95953Objects1.length = 0;
gdjs.Fase_322Code.GDMaquina_9595do_9595tempo_95953Objects2.length = 0;
gdjs.Fase_322Code.GDMaquina_9595do_9595tempo_95953Objects3.length = 0;
gdjs.Fase_322Code.GDMaquina_9595do_9595tempoObjects1.length = 0;
gdjs.Fase_322Code.GDMaquina_9595do_9595tempoObjects2.length = 0;
gdjs.Fase_322Code.GDMaquina_9595do_9595tempoObjects3.length = 0;
gdjs.Fase_322Code.GDPlayerObjects1.length = 0;
gdjs.Fase_322Code.GDPlayerObjects2.length = 0;
gdjs.Fase_322Code.GDPlayerObjects3.length = 0;
gdjs.Fase_322Code.GDPlataforma_95951Objects1.length = 0;
gdjs.Fase_322Code.GDPlataforma_95951Objects2.length = 0;
gdjs.Fase_322Code.GDPlataforma_95951Objects3.length = 0;
gdjs.Fase_322Code.GDPlataforma_95952Objects1.length = 0;
gdjs.Fase_322Code.GDPlataforma_95952Objects2.length = 0;
gdjs.Fase_322Code.GDPlataforma_95952Objects3.length = 0;
gdjs.Fase_322Code.GDPlataforma_95953Objects1.length = 0;
gdjs.Fase_322Code.GDPlataforma_95953Objects2.length = 0;
gdjs.Fase_322Code.GDPlataforma_95953Objects3.length = 0;
gdjs.Fase_322Code.GDPlataforma_95954Objects1.length = 0;
gdjs.Fase_322Code.GDPlataforma_95954Objects2.length = 0;
gdjs.Fase_322Code.GDPlataforma_95954Objects3.length = 0;
gdjs.Fase_322Code.GDEscadaObjects1.length = 0;
gdjs.Fase_322Code.GDEscadaObjects2.length = 0;
gdjs.Fase_322Code.GDEscadaObjects3.length = 0;
gdjs.Fase_322Code.GDEngrenagenObjects1.length = 0;
gdjs.Fase_322Code.GDEngrenagenObjects2.length = 0;
gdjs.Fase_322Code.GDEngrenagenObjects3.length = 0;
gdjs.Fase_322Code.GDPlataforma_95955Objects1.length = 0;
gdjs.Fase_322Code.GDPlataforma_95955Objects2.length = 0;
gdjs.Fase_322Code.GDPlataforma_95955Objects3.length = 0;

gdjs.Fase_322Code.eventsList8(runtimeScene);
gdjs.Fase_322Code.GDNewSpriteObjects1.length = 0;
gdjs.Fase_322Code.GDNewSpriteObjects2.length = 0;
gdjs.Fase_322Code.GDNewSpriteObjects3.length = 0;
gdjs.Fase_322Code.GDEngrenagem_9595Objects1.length = 0;
gdjs.Fase_322Code.GDEngrenagem_9595Objects2.length = 0;
gdjs.Fase_322Code.GDEngrenagem_9595Objects3.length = 0;
gdjs.Fase_322Code.GDRoboObjects1.length = 0;
gdjs.Fase_322Code.GDRoboObjects2.length = 0;
gdjs.Fase_322Code.GDRoboObjects3.length = 0;
gdjs.Fase_322Code.GDNewSprite2Objects1.length = 0;
gdjs.Fase_322Code.GDNewSprite2Objects2.length = 0;
gdjs.Fase_322Code.GDNewSprite2Objects3.length = 0;
gdjs.Fase_322Code.GDMaquina_9595do_9595tempo_95952Objects1.length = 0;
gdjs.Fase_322Code.GDMaquina_9595do_9595tempo_95952Objects2.length = 0;
gdjs.Fase_322Code.GDMaquina_9595do_9595tempo_95952Objects3.length = 0;
gdjs.Fase_322Code.GDMaquina_9595do_9595tempo_95953Objects1.length = 0;
gdjs.Fase_322Code.GDMaquina_9595do_9595tempo_95953Objects2.length = 0;
gdjs.Fase_322Code.GDMaquina_9595do_9595tempo_95953Objects3.length = 0;
gdjs.Fase_322Code.GDMaquina_9595do_9595tempoObjects1.length = 0;
gdjs.Fase_322Code.GDMaquina_9595do_9595tempoObjects2.length = 0;
gdjs.Fase_322Code.GDMaquina_9595do_9595tempoObjects3.length = 0;
gdjs.Fase_322Code.GDPlayerObjects1.length = 0;
gdjs.Fase_322Code.GDPlayerObjects2.length = 0;
gdjs.Fase_322Code.GDPlayerObjects3.length = 0;
gdjs.Fase_322Code.GDPlataforma_95951Objects1.length = 0;
gdjs.Fase_322Code.GDPlataforma_95951Objects2.length = 0;
gdjs.Fase_322Code.GDPlataforma_95951Objects3.length = 0;
gdjs.Fase_322Code.GDPlataforma_95952Objects1.length = 0;
gdjs.Fase_322Code.GDPlataforma_95952Objects2.length = 0;
gdjs.Fase_322Code.GDPlataforma_95952Objects3.length = 0;
gdjs.Fase_322Code.GDPlataforma_95953Objects1.length = 0;
gdjs.Fase_322Code.GDPlataforma_95953Objects2.length = 0;
gdjs.Fase_322Code.GDPlataforma_95953Objects3.length = 0;
gdjs.Fase_322Code.GDPlataforma_95954Objects1.length = 0;
gdjs.Fase_322Code.GDPlataforma_95954Objects2.length = 0;
gdjs.Fase_322Code.GDPlataforma_95954Objects3.length = 0;
gdjs.Fase_322Code.GDEscadaObjects1.length = 0;
gdjs.Fase_322Code.GDEscadaObjects2.length = 0;
gdjs.Fase_322Code.GDEscadaObjects3.length = 0;
gdjs.Fase_322Code.GDEngrenagenObjects1.length = 0;
gdjs.Fase_322Code.GDEngrenagenObjects2.length = 0;
gdjs.Fase_322Code.GDEngrenagenObjects3.length = 0;
gdjs.Fase_322Code.GDPlataforma_95955Objects1.length = 0;
gdjs.Fase_322Code.GDPlataforma_95955Objects2.length = 0;
gdjs.Fase_322Code.GDPlataforma_95955Objects3.length = 0;


return;

}

gdjs['Fase_322Code'] = gdjs.Fase_322Code;

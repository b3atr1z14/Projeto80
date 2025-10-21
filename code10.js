gdjs.Fase_325Code = {};
gdjs.Fase_325Code.localVariables = [];
gdjs.Fase_325Code.idToCallbackMap = new Map();
gdjs.Fase_325Code.GDRoboObjects1= [];
gdjs.Fase_325Code.GDRoboObjects2= [];
gdjs.Fase_325Code.GDRoboObjects3= [];
gdjs.Fase_325Code.GDNewSpriteObjects1= [];
gdjs.Fase_325Code.GDNewSpriteObjects2= [];
gdjs.Fase_325Code.GDNewSpriteObjects3= [];
gdjs.Fase_325Code.GDNewSprite2Objects1= [];
gdjs.Fase_325Code.GDNewSprite2Objects2= [];
gdjs.Fase_325Code.GDNewSprite2Objects3= [];
gdjs.Fase_325Code.GDNewSprite3Objects1= [];
gdjs.Fase_325Code.GDNewSprite3Objects2= [];
gdjs.Fase_325Code.GDNewSprite3Objects3= [];
gdjs.Fase_325Code.GDEngrenagemObjects1= [];
gdjs.Fase_325Code.GDEngrenagemObjects2= [];
gdjs.Fase_325Code.GDEngrenagemObjects3= [];
gdjs.Fase_325Code.GDMaquina_9595do_9595tempo_9595Objects1= [];
gdjs.Fase_325Code.GDMaquina_9595do_9595tempo_9595Objects2= [];
gdjs.Fase_325Code.GDMaquina_9595do_9595tempo_9595Objects3= [];
gdjs.Fase_325Code.GDMaquina_9595do_9595tempo_95952Objects1= [];
gdjs.Fase_325Code.GDMaquina_9595do_9595tempo_95952Objects2= [];
gdjs.Fase_325Code.GDMaquina_9595do_9595tempo_95952Objects3= [];
gdjs.Fase_325Code.GDMaquina_9595do_9595tempo_95953Objects1= [];
gdjs.Fase_325Code.GDMaquina_9595do_9595tempo_95953Objects2= [];
gdjs.Fase_325Code.GDMaquina_9595do_9595tempo_95953Objects3= [];
gdjs.Fase_325Code.GDPlayerObjects1= [];
gdjs.Fase_325Code.GDPlayerObjects2= [];
gdjs.Fase_325Code.GDPlayerObjects3= [];
gdjs.Fase_325Code.GDPlataforma_95951Objects1= [];
gdjs.Fase_325Code.GDPlataforma_95951Objects2= [];
gdjs.Fase_325Code.GDPlataforma_95951Objects3= [];
gdjs.Fase_325Code.GDPlataforma_95952Objects1= [];
gdjs.Fase_325Code.GDPlataforma_95952Objects2= [];
gdjs.Fase_325Code.GDPlataforma_95952Objects3= [];
gdjs.Fase_325Code.GDPlataforma_95953Objects1= [];
gdjs.Fase_325Code.GDPlataforma_95953Objects2= [];
gdjs.Fase_325Code.GDPlataforma_95953Objects3= [];
gdjs.Fase_325Code.GDPlataforma_95954Objects1= [];
gdjs.Fase_325Code.GDPlataforma_95954Objects2= [];
gdjs.Fase_325Code.GDPlataforma_95954Objects3= [];
gdjs.Fase_325Code.GDEscadaObjects1= [];
gdjs.Fase_325Code.GDEscadaObjects2= [];
gdjs.Fase_325Code.GDEscadaObjects3= [];
gdjs.Fase_325Code.GDEngrenagenObjects1= [];
gdjs.Fase_325Code.GDEngrenagenObjects2= [];
gdjs.Fase_325Code.GDEngrenagenObjects3= [];
gdjs.Fase_325Code.GDPlataforma_95955Objects1= [];
gdjs.Fase_325Code.GDPlataforma_95955Objects2= [];
gdjs.Fase_325Code.GDPlataforma_95955Objects3= [];


gdjs.Fase_325Code.mapOfGDgdjs_9546Fase_9595325Code_9546GDPlayerObjects1Objects = Hashtable.newFrom({"Player": gdjs.Fase_325Code.GDPlayerObjects1});
gdjs.Fase_325Code.mapOfGDgdjs_9546Fase_9595325Code_9546GDEngrenagemObjects1Objects = Hashtable.newFrom({"Engrenagem": gdjs.Fase_325Code.GDEngrenagemObjects1});
gdjs.Fase_325Code.mapOfGDgdjs_9546Fase_9595325Code_9546GDPlayerObjects1Objects = Hashtable.newFrom({"Player": gdjs.Fase_325Code.GDPlayerObjects1});
gdjs.Fase_325Code.mapOfGDgdjs_9546Fase_9595325Code_9546GDMaquina_95959595do_95959595tempo_95959595Objects1Objects = Hashtable.newFrom({"Maquina_do_tempo_": gdjs.Fase_325Code.GDMaquina_9595do_9595tempo_9595Objects1});
gdjs.Fase_325Code.asyncCallback15032308 = function (runtimeScene, asyncObjectsList) {
asyncObjectsList.restoreLocalVariablesContainers(gdjs.Fase_325Code.localVariables);
gdjs.copyArray(runtimeScene.getObjects("Maquina_do_tempo_3"), gdjs.Fase_325Code.GDMaquina_9595do_9595tempo_95953Objects3);
{for(var i = 0, len = gdjs.Fase_325Code.GDMaquina_9595do_9595tempo_95953Objects3.length ;i < len;++i) {
    gdjs.Fase_325Code.GDMaquina_9595do_9595tempo_95953Objects3[i].hide();
}
}
gdjs.Fase_325Code.localVariables.length = 0;
}
gdjs.Fase_325Code.idToCallbackMap.set(15032308, gdjs.Fase_325Code.asyncCallback15032308);
gdjs.Fase_325Code.eventsList0 = function(runtimeScene, asyncObjectsList) {

{


{
const parentAsyncObjectsList = asyncObjectsList;
{
const asyncObjectsList = gdjs.LongLivedObjectsList.from(parentAsyncObjectsList);
asyncObjectsList.backupLocalVariablesContainers(gdjs.Fase_325Code.localVariables);
runtimeScene.getAsyncTasksManager().addTask(gdjs.evtTools.runtimeScene.wait(0), (runtimeScene) => (gdjs.Fase_325Code.asyncCallback15032308(runtimeScene, asyncObjectsList)), 15032308, asyncObjectsList);
}
}

}


};gdjs.Fase_325Code.asyncCallback15032068 = function (runtimeScene, asyncObjectsList) {
asyncObjectsList.restoreLocalVariablesContainers(gdjs.Fase_325Code.localVariables);
gdjs.copyArray(runtimeScene.getObjects("Maquina_do_tempo_2"), gdjs.Fase_325Code.GDMaquina_9595do_9595tempo_95952Objects2);
{for(var i = 0, len = gdjs.Fase_325Code.GDMaquina_9595do_9595tempo_95952Objects2.length ;i < len;++i) {
    gdjs.Fase_325Code.GDMaquina_9595do_9595tempo_95952Objects2[i].hide(false);
}
}

{ //Subevents
gdjs.Fase_325Code.eventsList0(runtimeScene, asyncObjectsList);} //End of subevents
gdjs.Fase_325Code.localVariables.length = 0;
}
gdjs.Fase_325Code.idToCallbackMap.set(15032068, gdjs.Fase_325Code.asyncCallback15032068);
gdjs.Fase_325Code.eventsList1 = function(runtimeScene) {

{


{
{
const asyncObjectsList = new gdjs.LongLivedObjectsList();
asyncObjectsList.backupLocalVariablesContainers(gdjs.Fase_325Code.localVariables);
runtimeScene.getAsyncTasksManager().addTask(gdjs.evtTools.runtimeScene.wait(2.5), (runtimeScene) => (gdjs.Fase_325Code.asyncCallback15032068(runtimeScene, asyncObjectsList)), 15032068, asyncObjectsList);
}
}

}


};gdjs.Fase_325Code.mapOfGDgdjs_9546Fase_9595325Code_9546GDPlayerObjects1Objects = Hashtable.newFrom({"Player": gdjs.Fase_325Code.GDPlayerObjects1});
gdjs.Fase_325Code.mapOfGDgdjs_9546Fase_9595325Code_9546GDMaquina_95959595do_95959595tempo_959595953Objects1Objects = Hashtable.newFrom({"Maquina_do_tempo_3": gdjs.Fase_325Code.GDMaquina_9595do_9595tempo_95953Objects1});
gdjs.Fase_325Code.asyncCallback15033796 = function (runtimeScene, asyncObjectsList) {
asyncObjectsList.restoreLocalVariablesContainers(gdjs.Fase_325Code.localVariables);
{gdjs.evtTools.runtimeScene.replaceScene(runtimeScene, "final", false);
}
gdjs.Fase_325Code.localVariables.length = 0;
}
gdjs.Fase_325Code.idToCallbackMap.set(15033796, gdjs.Fase_325Code.asyncCallback15033796);
gdjs.Fase_325Code.eventsList2 = function(runtimeScene, asyncObjectsList) {

{


{
const parentAsyncObjectsList = asyncObjectsList;
{
const asyncObjectsList = gdjs.LongLivedObjectsList.from(parentAsyncObjectsList);
asyncObjectsList.backupLocalVariablesContainers(gdjs.Fase_325Code.localVariables);
runtimeScene.getAsyncTasksManager().addTask(gdjs.evtTools.runtimeScene.wait(3), (runtimeScene) => (gdjs.Fase_325Code.asyncCallback15033796(runtimeScene, asyncObjectsList)), 15033796, asyncObjectsList);
}
}

}


};gdjs.Fase_325Code.asyncCallback15033044 = function (runtimeScene, asyncObjectsList) {
asyncObjectsList.restoreLocalVariablesContainers(gdjs.Fase_325Code.localVariables);
gdjs.copyArray(asyncObjectsList.getObjects("Player"), gdjs.Fase_325Code.GDPlayerObjects2);

{for(var i = 0, len = gdjs.Fase_325Code.GDPlayerObjects2.length ;i < len;++i) {
    gdjs.Fase_325Code.GDPlayerObjects2[i].deleteFromScene(runtimeScene);
}
}

{ //Subevents
gdjs.Fase_325Code.eventsList2(runtimeScene, asyncObjectsList);} //End of subevents
gdjs.Fase_325Code.localVariables.length = 0;
}
gdjs.Fase_325Code.idToCallbackMap.set(15033044, gdjs.Fase_325Code.asyncCallback15033044);
gdjs.Fase_325Code.eventsList3 = function(runtimeScene) {

{


{
{
const asyncObjectsList = new gdjs.LongLivedObjectsList();
asyncObjectsList.backupLocalVariablesContainers(gdjs.Fase_325Code.localVariables);
for (const obj of gdjs.Fase_325Code.GDPlayerObjects1) asyncObjectsList.addObject("Player", obj);
runtimeScene.getAsyncTasksManager().addTask(gdjs.evtTools.runtimeScene.wait(1.5), (runtimeScene) => (gdjs.Fase_325Code.asyncCallback15033044(runtimeScene, asyncObjectsList)), 15033044, asyncObjectsList);
}
}

}


};gdjs.Fase_325Code.eventsList4 = function(runtimeScene) {

{

gdjs.copyArray(runtimeScene.getObjects("NewSprite2"), gdjs.Fase_325Code.GDNewSprite2Objects1);
/* Reuse gdjs.Fase_325Code.GDRoboObjects1 */

let isConditionTrue_0 = false;
isConditionTrue_0 = false;
for (var i = 0, k = 0, l = gdjs.Fase_325Code.GDNewSprite2Objects1.length;i<l;++i) {
    if ( gdjs.Fase_325Code.GDNewSprite2Objects1[i].isCollidingWithPoint((( gdjs.Fase_325Code.GDRoboObjects1.length === 0 ) ? 0 :gdjs.Fase_325Code.GDRoboObjects1[0].getPointX("Checker")), (( gdjs.Fase_325Code.GDRoboObjects1.length === 0 ) ? 0 :gdjs.Fase_325Code.GDRoboObjects1[0].getPointY("Checker"))) ) {
        isConditionTrue_0 = true;
        gdjs.Fase_325Code.GDNewSprite2Objects1[k] = gdjs.Fase_325Code.GDNewSprite2Objects1[i];
        ++k;
    }
}
gdjs.Fase_325Code.GDNewSprite2Objects1.length = k;
if (isConditionTrue_0) {
/* Reuse gdjs.Fase_325Code.GDRoboObjects1 */
{for(var i = 0, len = gdjs.Fase_325Code.GDRoboObjects1.length ;i < len;++i) {
    gdjs.Fase_325Code.GDRoboObjects1[i].getBehavior("Flippable").flipX(false);
}
}
}

}


};gdjs.Fase_325Code.eventsList5 = function(runtimeScene) {

{

gdjs.copyArray(runtimeScene.getObjects("NewSprite2"), gdjs.Fase_325Code.GDNewSprite2Objects1);
/* Reuse gdjs.Fase_325Code.GDRoboObjects1 */

let isConditionTrue_0 = false;
isConditionTrue_0 = false;
for (var i = 0, k = 0, l = gdjs.Fase_325Code.GDNewSprite2Objects1.length;i<l;++i) {
    if ( gdjs.Fase_325Code.GDNewSprite2Objects1[i].isCollidingWithPoint((( gdjs.Fase_325Code.GDRoboObjects1.length === 0 ) ? 0 :gdjs.Fase_325Code.GDRoboObjects1[0].getPointX("Checker")), (( gdjs.Fase_325Code.GDRoboObjects1.length === 0 ) ? 0 :gdjs.Fase_325Code.GDRoboObjects1[0].getPointY("Checker"))) ) {
        isConditionTrue_0 = true;
        gdjs.Fase_325Code.GDNewSprite2Objects1[k] = gdjs.Fase_325Code.GDNewSprite2Objects1[i];
        ++k;
    }
}
gdjs.Fase_325Code.GDNewSprite2Objects1.length = k;
if (isConditionTrue_0) {
/* Reuse gdjs.Fase_325Code.GDRoboObjects1 */
{for(var i = 0, len = gdjs.Fase_325Code.GDRoboObjects1.length ;i < len;++i) {
    gdjs.Fase_325Code.GDRoboObjects1[i].getBehavior("Flippable").flipX(true);
}
}
}

}


};gdjs.Fase_325Code.mapOfGDgdjs_9546Fase_9595325Code_9546GDPlayerObjects1Objects = Hashtable.newFrom({"Player": gdjs.Fase_325Code.GDPlayerObjects1});
gdjs.Fase_325Code.mapOfGDgdjs_9546Fase_9595325Code_9546GDRoboObjects1Objects = Hashtable.newFrom({"Robo": gdjs.Fase_325Code.GDRoboObjects1});
gdjs.Fase_325Code.asyncCallback14462428 = function (runtimeScene, asyncObjectsList) {
asyncObjectsList.restoreLocalVariablesContainers(gdjs.Fase_325Code.localVariables);
gdjs.copyArray(asyncObjectsList.getObjects("Player"), gdjs.Fase_325Code.GDPlayerObjects2);

{for(var i = 0, len = gdjs.Fase_325Code.GDPlayerObjects2.length ;i < len;++i) {
    gdjs.Fase_325Code.GDPlayerObjects2[i].deleteFromScene(runtimeScene);
}
}
{gdjs.evtTools.runtimeScene.pushScene(runtimeScene, "Fase 5");
}
gdjs.Fase_325Code.localVariables.length = 0;
}
gdjs.Fase_325Code.idToCallbackMap.set(14462428, gdjs.Fase_325Code.asyncCallback14462428);
gdjs.Fase_325Code.eventsList6 = function(runtimeScene) {

{


{
{
const asyncObjectsList = new gdjs.LongLivedObjectsList();
asyncObjectsList.backupLocalVariablesContainers(gdjs.Fase_325Code.localVariables);
for (const obj of gdjs.Fase_325Code.GDPlayerObjects1) asyncObjectsList.addObject("Player", obj);
runtimeScene.getAsyncTasksManager().addTask(gdjs.evtTools.runtimeScene.wait(2.5), (runtimeScene) => (gdjs.Fase_325Code.asyncCallback14462428(runtimeScene, asyncObjectsList)), 14462428, asyncObjectsList);
}
}

}


};gdjs.Fase_325Code.eventsList7 = function(runtimeScene) {

{


let isConditionTrue_0 = false;
isConditionTrue_0 = false;
isConditionTrue_0 = gdjs.evtTools.runtimeScene.sceneJustBegins(runtimeScene);
if (isConditionTrue_0) {
{gdjs.evtTools.sound.playSound(runtimeScene, "final.mp3", true, 40, 1);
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

gdjs.copyArray(runtimeScene.getObjects("Engrenagem"), gdjs.Fase_325Code.GDEngrenagemObjects1);
gdjs.copyArray(runtimeScene.getObjects("Player"), gdjs.Fase_325Code.GDPlayerObjects1);

let isConditionTrue_0 = false;
isConditionTrue_0 = false;
isConditionTrue_0 = gdjs.evtTools.object.hitBoxesCollisionTest(gdjs.Fase_325Code.mapOfGDgdjs_9546Fase_9595325Code_9546GDPlayerObjects1Objects, gdjs.Fase_325Code.mapOfGDgdjs_9546Fase_9595325Code_9546GDEngrenagemObjects1Objects, false, runtimeScene, false);
if (isConditionTrue_0) {
/* Reuse gdjs.Fase_325Code.GDEngrenagemObjects1 */
gdjs.copyArray(runtimeScene.getObjects("Engrenagen"), gdjs.Fase_325Code.GDEngrenagenObjects1);
{for(var i = 0, len = gdjs.Fase_325Code.GDEngrenagemObjects1.length ;i < len;++i) {
    gdjs.Fase_325Code.GDEngrenagemObjects1[i].deleteFromScene(runtimeScene);
}
}
{gdjs.evtTools.sound.playSound(runtimeScene, "metal.mp3", false, 40, 1);
}
{runtimeScene.getScene().getVariables().getFromIndex(0).add(1);
}
{for(var i = 0, len = gdjs.Fase_325Code.GDEngrenagenObjects1.length ;i < len;++i) {
    gdjs.Fase_325Code.GDEngrenagenObjects1[i].getBehavior("Text").setText("Engrenagens: " + runtimeScene.getScene().getVariables().getFromIndex(0).getAsString());
}
}
}

}


{

gdjs.copyArray(runtimeScene.getObjects("Maquina_do_tempo_"), gdjs.Fase_325Code.GDMaquina_9595do_9595tempo_9595Objects1);
gdjs.copyArray(runtimeScene.getObjects("Player"), gdjs.Fase_325Code.GDPlayerObjects1);

let isConditionTrue_0 = false;
isConditionTrue_0 = false;
isConditionTrue_0 = gdjs.evtTools.object.hitBoxesCollisionTest(gdjs.Fase_325Code.mapOfGDgdjs_9546Fase_9595325Code_9546GDPlayerObjects1Objects, gdjs.Fase_325Code.mapOfGDgdjs_9546Fase_9595325Code_9546GDMaquina_95959595do_95959595tempo_95959595Objects1Objects, false, runtimeScene, false);
if (isConditionTrue_0) {
isConditionTrue_0 = false;
{let isConditionTrue_1 = false;
isConditionTrue_0 = false;
{
{isConditionTrue_1 = (runtimeScene.getScene().getVariables().getFromIndex(0).getAsNumber() == 6);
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
/* Reuse gdjs.Fase_325Code.GDMaquina_9595do_9595tempo_9595Objects1 */
{for(var i = 0, len = gdjs.Fase_325Code.GDMaquina_9595do_9595tempo_9595Objects1.length ;i < len;++i) {
    gdjs.Fase_325Code.GDMaquina_9595do_9595tempo_9595Objects1[i].deleteFromScene(runtimeScene);
}
}

{ //Subevents
gdjs.Fase_325Code.eventsList1(runtimeScene);} //End of subevents
}

}


{

gdjs.copyArray(runtimeScene.getObjects("Maquina_do_tempo_3"), gdjs.Fase_325Code.GDMaquina_9595do_9595tempo_95953Objects1);
gdjs.copyArray(runtimeScene.getObjects("Player"), gdjs.Fase_325Code.GDPlayerObjects1);

let isConditionTrue_0 = false;
isConditionTrue_0 = false;
isConditionTrue_0 = gdjs.evtTools.object.hitBoxesCollisionTest(gdjs.Fase_325Code.mapOfGDgdjs_9546Fase_9595325Code_9546GDPlayerObjects1Objects, gdjs.Fase_325Code.mapOfGDgdjs_9546Fase_9595325Code_9546GDMaquina_95959595do_95959595tempo_959595953Objects1Objects, false, runtimeScene, false);
if (isConditionTrue_0) {
isConditionTrue_0 = false;
{isConditionTrue_0 = (runtimeScene.getScene().getVariables().getFromIndex(0).getAsNumber() == 6);
}
}
if (isConditionTrue_0) {

{ //Subevents
gdjs.Fase_325Code.eventsList3(runtimeScene);} //End of subevents
}

}


{

gdjs.copyArray(runtimeScene.getObjects("Robo"), gdjs.Fase_325Code.GDRoboObjects1);

let isConditionTrue_0 = false;
isConditionTrue_0 = false;
for (var i = 0, k = 0, l = gdjs.Fase_325Code.GDRoboObjects1.length;i<l;++i) {
    if ( gdjs.Fase_325Code.GDRoboObjects1[i].getBehavior("Flippable").isFlippedX() ) {
        isConditionTrue_0 = true;
        gdjs.Fase_325Code.GDRoboObjects1[k] = gdjs.Fase_325Code.GDRoboObjects1[i];
        ++k;
    }
}
gdjs.Fase_325Code.GDRoboObjects1.length = k;
if (isConditionTrue_0) {
/* Reuse gdjs.Fase_325Code.GDRoboObjects1 */
{for(var i = 0, len = gdjs.Fase_325Code.GDRoboObjects1.length ;i < len;++i) {
    gdjs.Fase_325Code.GDRoboObjects1[i].getBehavior("PlatformerObject").simulateRightKey();
}
}

{ //Subevents
gdjs.Fase_325Code.eventsList4(runtimeScene);} //End of subevents
}

}


{

gdjs.copyArray(runtimeScene.getObjects("Robo"), gdjs.Fase_325Code.GDRoboObjects1);

let isConditionTrue_0 = false;
isConditionTrue_0 = false;
for (var i = 0, k = 0, l = gdjs.Fase_325Code.GDRoboObjects1.length;i<l;++i) {
    if ( !(gdjs.Fase_325Code.GDRoboObjects1[i].getBehavior("Flippable").isFlippedX()) ) {
        isConditionTrue_0 = true;
        gdjs.Fase_325Code.GDRoboObjects1[k] = gdjs.Fase_325Code.GDRoboObjects1[i];
        ++k;
    }
}
gdjs.Fase_325Code.GDRoboObjects1.length = k;
if (isConditionTrue_0) {
/* Reuse gdjs.Fase_325Code.GDRoboObjects1 */
{for(var i = 0, len = gdjs.Fase_325Code.GDRoboObjects1.length ;i < len;++i) {
    gdjs.Fase_325Code.GDRoboObjects1[i].getBehavior("PlatformerObject").simulateLeftKey();
}
}

{ //Subevents
gdjs.Fase_325Code.eventsList5(runtimeScene);} //End of subevents
}

}


{

gdjs.copyArray(runtimeScene.getObjects("Player"), gdjs.Fase_325Code.GDPlayerObjects1);
gdjs.copyArray(runtimeScene.getObjects("Robo"), gdjs.Fase_325Code.GDRoboObjects1);

let isConditionTrue_0 = false;
isConditionTrue_0 = false;
isConditionTrue_0 = gdjs.evtTools.object.hitBoxesCollisionTest(gdjs.Fase_325Code.mapOfGDgdjs_9546Fase_9595325Code_9546GDPlayerObjects1Objects, gdjs.Fase_325Code.mapOfGDgdjs_9546Fase_9595325Code_9546GDRoboObjects1Objects, false, runtimeScene, false);
if (isConditionTrue_0) {
/* Reuse gdjs.Fase_325Code.GDPlayerObjects1 */
{for(var i = 0, len = gdjs.Fase_325Code.GDPlayerObjects1.length ;i < len;++i) {
    gdjs.Fase_325Code.GDPlayerObjects1[i].getBehavior("Animation").setAnimationName("Death");
}
}

{ //Subevents
gdjs.Fase_325Code.eventsList6(runtimeScene);} //End of subevents
}

}


{


let isConditionTrue_0 = false;
{
}

}


};

gdjs.Fase_325Code.func = function(runtimeScene) {
runtimeScene.getOnceTriggers().startNewFrame();

gdjs.Fase_325Code.GDRoboObjects1.length = 0;
gdjs.Fase_325Code.GDRoboObjects2.length = 0;
gdjs.Fase_325Code.GDRoboObjects3.length = 0;
gdjs.Fase_325Code.GDNewSpriteObjects1.length = 0;
gdjs.Fase_325Code.GDNewSpriteObjects2.length = 0;
gdjs.Fase_325Code.GDNewSpriteObjects3.length = 0;
gdjs.Fase_325Code.GDNewSprite2Objects1.length = 0;
gdjs.Fase_325Code.GDNewSprite2Objects2.length = 0;
gdjs.Fase_325Code.GDNewSprite2Objects3.length = 0;
gdjs.Fase_325Code.GDNewSprite3Objects1.length = 0;
gdjs.Fase_325Code.GDNewSprite3Objects2.length = 0;
gdjs.Fase_325Code.GDNewSprite3Objects3.length = 0;
gdjs.Fase_325Code.GDEngrenagemObjects1.length = 0;
gdjs.Fase_325Code.GDEngrenagemObjects2.length = 0;
gdjs.Fase_325Code.GDEngrenagemObjects3.length = 0;
gdjs.Fase_325Code.GDMaquina_9595do_9595tempo_9595Objects1.length = 0;
gdjs.Fase_325Code.GDMaquina_9595do_9595tempo_9595Objects2.length = 0;
gdjs.Fase_325Code.GDMaquina_9595do_9595tempo_9595Objects3.length = 0;
gdjs.Fase_325Code.GDMaquina_9595do_9595tempo_95952Objects1.length = 0;
gdjs.Fase_325Code.GDMaquina_9595do_9595tempo_95952Objects2.length = 0;
gdjs.Fase_325Code.GDMaquina_9595do_9595tempo_95952Objects3.length = 0;
gdjs.Fase_325Code.GDMaquina_9595do_9595tempo_95953Objects1.length = 0;
gdjs.Fase_325Code.GDMaquina_9595do_9595tempo_95953Objects2.length = 0;
gdjs.Fase_325Code.GDMaquina_9595do_9595tempo_95953Objects3.length = 0;
gdjs.Fase_325Code.GDPlayerObjects1.length = 0;
gdjs.Fase_325Code.GDPlayerObjects2.length = 0;
gdjs.Fase_325Code.GDPlayerObjects3.length = 0;
gdjs.Fase_325Code.GDPlataforma_95951Objects1.length = 0;
gdjs.Fase_325Code.GDPlataforma_95951Objects2.length = 0;
gdjs.Fase_325Code.GDPlataforma_95951Objects3.length = 0;
gdjs.Fase_325Code.GDPlataforma_95952Objects1.length = 0;
gdjs.Fase_325Code.GDPlataforma_95952Objects2.length = 0;
gdjs.Fase_325Code.GDPlataforma_95952Objects3.length = 0;
gdjs.Fase_325Code.GDPlataforma_95953Objects1.length = 0;
gdjs.Fase_325Code.GDPlataforma_95953Objects2.length = 0;
gdjs.Fase_325Code.GDPlataforma_95953Objects3.length = 0;
gdjs.Fase_325Code.GDPlataforma_95954Objects1.length = 0;
gdjs.Fase_325Code.GDPlataforma_95954Objects2.length = 0;
gdjs.Fase_325Code.GDPlataforma_95954Objects3.length = 0;
gdjs.Fase_325Code.GDEscadaObjects1.length = 0;
gdjs.Fase_325Code.GDEscadaObjects2.length = 0;
gdjs.Fase_325Code.GDEscadaObjects3.length = 0;
gdjs.Fase_325Code.GDEngrenagenObjects1.length = 0;
gdjs.Fase_325Code.GDEngrenagenObjects2.length = 0;
gdjs.Fase_325Code.GDEngrenagenObjects3.length = 0;
gdjs.Fase_325Code.GDPlataforma_95955Objects1.length = 0;
gdjs.Fase_325Code.GDPlataforma_95955Objects2.length = 0;
gdjs.Fase_325Code.GDPlataforma_95955Objects3.length = 0;

gdjs.Fase_325Code.eventsList7(runtimeScene);
gdjs.Fase_325Code.GDRoboObjects1.length = 0;
gdjs.Fase_325Code.GDRoboObjects2.length = 0;
gdjs.Fase_325Code.GDRoboObjects3.length = 0;
gdjs.Fase_325Code.GDNewSpriteObjects1.length = 0;
gdjs.Fase_325Code.GDNewSpriteObjects2.length = 0;
gdjs.Fase_325Code.GDNewSpriteObjects3.length = 0;
gdjs.Fase_325Code.GDNewSprite2Objects1.length = 0;
gdjs.Fase_325Code.GDNewSprite2Objects2.length = 0;
gdjs.Fase_325Code.GDNewSprite2Objects3.length = 0;
gdjs.Fase_325Code.GDNewSprite3Objects1.length = 0;
gdjs.Fase_325Code.GDNewSprite3Objects2.length = 0;
gdjs.Fase_325Code.GDNewSprite3Objects3.length = 0;
gdjs.Fase_325Code.GDEngrenagemObjects1.length = 0;
gdjs.Fase_325Code.GDEngrenagemObjects2.length = 0;
gdjs.Fase_325Code.GDEngrenagemObjects3.length = 0;
gdjs.Fase_325Code.GDMaquina_9595do_9595tempo_9595Objects1.length = 0;
gdjs.Fase_325Code.GDMaquina_9595do_9595tempo_9595Objects2.length = 0;
gdjs.Fase_325Code.GDMaquina_9595do_9595tempo_9595Objects3.length = 0;
gdjs.Fase_325Code.GDMaquina_9595do_9595tempo_95952Objects1.length = 0;
gdjs.Fase_325Code.GDMaquina_9595do_9595tempo_95952Objects2.length = 0;
gdjs.Fase_325Code.GDMaquina_9595do_9595tempo_95952Objects3.length = 0;
gdjs.Fase_325Code.GDMaquina_9595do_9595tempo_95953Objects1.length = 0;
gdjs.Fase_325Code.GDMaquina_9595do_9595tempo_95953Objects2.length = 0;
gdjs.Fase_325Code.GDMaquina_9595do_9595tempo_95953Objects3.length = 0;
gdjs.Fase_325Code.GDPlayerObjects1.length = 0;
gdjs.Fase_325Code.GDPlayerObjects2.length = 0;
gdjs.Fase_325Code.GDPlayerObjects3.length = 0;
gdjs.Fase_325Code.GDPlataforma_95951Objects1.length = 0;
gdjs.Fase_325Code.GDPlataforma_95951Objects2.length = 0;
gdjs.Fase_325Code.GDPlataforma_95951Objects3.length = 0;
gdjs.Fase_325Code.GDPlataforma_95952Objects1.length = 0;
gdjs.Fase_325Code.GDPlataforma_95952Objects2.length = 0;
gdjs.Fase_325Code.GDPlataforma_95952Objects3.length = 0;
gdjs.Fase_325Code.GDPlataforma_95953Objects1.length = 0;
gdjs.Fase_325Code.GDPlataforma_95953Objects2.length = 0;
gdjs.Fase_325Code.GDPlataforma_95953Objects3.length = 0;
gdjs.Fase_325Code.GDPlataforma_95954Objects1.length = 0;
gdjs.Fase_325Code.GDPlataforma_95954Objects2.length = 0;
gdjs.Fase_325Code.GDPlataforma_95954Objects3.length = 0;
gdjs.Fase_325Code.GDEscadaObjects1.length = 0;
gdjs.Fase_325Code.GDEscadaObjects2.length = 0;
gdjs.Fase_325Code.GDEscadaObjects3.length = 0;
gdjs.Fase_325Code.GDEngrenagenObjects1.length = 0;
gdjs.Fase_325Code.GDEngrenagenObjects2.length = 0;
gdjs.Fase_325Code.GDEngrenagenObjects3.length = 0;
gdjs.Fase_325Code.GDPlataforma_95955Objects1.length = 0;
gdjs.Fase_325Code.GDPlataforma_95955Objects2.length = 0;
gdjs.Fase_325Code.GDPlataforma_95955Objects3.length = 0;


return;

}

gdjs['Fase_325Code'] = gdjs.Fase_325Code;

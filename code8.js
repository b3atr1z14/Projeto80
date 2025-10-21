gdjs.fase_324Code = {};
gdjs.fase_324Code.localVariables = [];
gdjs.fase_324Code.idToCallbackMap = new Map();
gdjs.fase_324Code.GDNewSpriteObjects1= [];
gdjs.fase_324Code.GDNewSpriteObjects2= [];
gdjs.fase_324Code.GDNewSpriteObjects3= [];
gdjs.fase_324Code.GDRoboObjects1= [];
gdjs.fase_324Code.GDRoboObjects2= [];
gdjs.fase_324Code.GDRoboObjects3= [];
gdjs.fase_324Code.GDPlataformaObjects1= [];
gdjs.fase_324Code.GDPlataformaObjects2= [];
gdjs.fase_324Code.GDPlataformaObjects3= [];
gdjs.fase_324Code.GDPltaforma_9595Objects1= [];
gdjs.fase_324Code.GDPltaforma_9595Objects2= [];
gdjs.fase_324Code.GDPltaforma_9595Objects3= [];
gdjs.fase_324Code.GDNewSprite2Objects1= [];
gdjs.fase_324Code.GDNewSprite2Objects2= [];
gdjs.fase_324Code.GDNewSprite2Objects3= [];
gdjs.fase_324Code.GDEngrenagem_9595Objects1= [];
gdjs.fase_324Code.GDEngrenagem_9595Objects2= [];
gdjs.fase_324Code.GDEngrenagem_9595Objects3= [];
gdjs.fase_324Code.GDMaquita_9595do_9595tempoObjects1= [];
gdjs.fase_324Code.GDMaquita_9595do_9595tempoObjects2= [];
gdjs.fase_324Code.GDMaquita_9595do_9595tempoObjects3= [];
gdjs.fase_324Code.GDMaquina_9595do_9595tempo_95952Objects1= [];
gdjs.fase_324Code.GDMaquina_9595do_9595tempo_95952Objects2= [];
gdjs.fase_324Code.GDMaquina_9595do_9595tempo_95952Objects3= [];
gdjs.fase_324Code.GDMaquina_9595do_9595tempo_95953Objects1= [];
gdjs.fase_324Code.GDMaquina_9595do_9595tempo_95953Objects2= [];
gdjs.fase_324Code.GDMaquina_9595do_9595tempo_95953Objects3= [];
gdjs.fase_324Code.GDPlayerObjects1= [];
gdjs.fase_324Code.GDPlayerObjects2= [];
gdjs.fase_324Code.GDPlayerObjects3= [];
gdjs.fase_324Code.GDPlataforma_95951Objects1= [];
gdjs.fase_324Code.GDPlataforma_95951Objects2= [];
gdjs.fase_324Code.GDPlataforma_95951Objects3= [];
gdjs.fase_324Code.GDPlataforma_95952Objects1= [];
gdjs.fase_324Code.GDPlataforma_95952Objects2= [];
gdjs.fase_324Code.GDPlataforma_95952Objects3= [];
gdjs.fase_324Code.GDPlataforma_95953Objects1= [];
gdjs.fase_324Code.GDPlataforma_95953Objects2= [];
gdjs.fase_324Code.GDPlataforma_95953Objects3= [];
gdjs.fase_324Code.GDPlataforma_95954Objects1= [];
gdjs.fase_324Code.GDPlataforma_95954Objects2= [];
gdjs.fase_324Code.GDPlataforma_95954Objects3= [];
gdjs.fase_324Code.GDEscadaObjects1= [];
gdjs.fase_324Code.GDEscadaObjects2= [];
gdjs.fase_324Code.GDEscadaObjects3= [];
gdjs.fase_324Code.GDEngrenagenObjects1= [];
gdjs.fase_324Code.GDEngrenagenObjects2= [];
gdjs.fase_324Code.GDEngrenagenObjects3= [];
gdjs.fase_324Code.GDPlataforma_95955Objects1= [];
gdjs.fase_324Code.GDPlataforma_95955Objects2= [];
gdjs.fase_324Code.GDPlataforma_95955Objects3= [];


gdjs.fase_324Code.mapOfGDgdjs_9546fase_9595324Code_9546GDPlayerObjects1Objects = Hashtable.newFrom({"Player": gdjs.fase_324Code.GDPlayerObjects1});
gdjs.fase_324Code.mapOfGDgdjs_9546fase_9595324Code_9546GDEngrenagem_95959595Objects1Objects = Hashtable.newFrom({"Engrenagem_": gdjs.fase_324Code.GDEngrenagem_9595Objects1});
gdjs.fase_324Code.eventsList0 = function(runtimeScene) {

{

gdjs.copyArray(runtimeScene.getObjects("Plataforma"), gdjs.fase_324Code.GDPlataformaObjects1);
/* Reuse gdjs.fase_324Code.GDRoboObjects1 */

let isConditionTrue_0 = false;
isConditionTrue_0 = false;
for (var i = 0, k = 0, l = gdjs.fase_324Code.GDPlataformaObjects1.length;i<l;++i) {
    if ( gdjs.fase_324Code.GDPlataformaObjects1[i].isCollidingWithPoint((( gdjs.fase_324Code.GDRoboObjects1.length === 0 ) ? 0 :gdjs.fase_324Code.GDRoboObjects1[0].getPointX("Checker")), (( gdjs.fase_324Code.GDRoboObjects1.length === 0 ) ? 0 :gdjs.fase_324Code.GDRoboObjects1[0].getPointY("Checker"))) ) {
        isConditionTrue_0 = true;
        gdjs.fase_324Code.GDPlataformaObjects1[k] = gdjs.fase_324Code.GDPlataformaObjects1[i];
        ++k;
    }
}
gdjs.fase_324Code.GDPlataformaObjects1.length = k;
if (isConditionTrue_0) {
/* Reuse gdjs.fase_324Code.GDRoboObjects1 */
{for(var i = 0, len = gdjs.fase_324Code.GDRoboObjects1.length ;i < len;++i) {
    gdjs.fase_324Code.GDRoboObjects1[i].getBehavior("Flippable").flipX(false);
}
}
}

}


};gdjs.fase_324Code.eventsList1 = function(runtimeScene) {

{

gdjs.copyArray(runtimeScene.getObjects("Plataforma"), gdjs.fase_324Code.GDPlataformaObjects1);
/* Reuse gdjs.fase_324Code.GDRoboObjects1 */

let isConditionTrue_0 = false;
isConditionTrue_0 = false;
for (var i = 0, k = 0, l = gdjs.fase_324Code.GDPlataformaObjects1.length;i<l;++i) {
    if ( gdjs.fase_324Code.GDPlataformaObjects1[i].isCollidingWithPoint((( gdjs.fase_324Code.GDRoboObjects1.length === 0 ) ? 0 :gdjs.fase_324Code.GDRoboObjects1[0].getPointX("Checker")), (( gdjs.fase_324Code.GDRoboObjects1.length === 0 ) ? 0 :gdjs.fase_324Code.GDRoboObjects1[0].getPointY("Checker"))) ) {
        isConditionTrue_0 = true;
        gdjs.fase_324Code.GDPlataformaObjects1[k] = gdjs.fase_324Code.GDPlataformaObjects1[i];
        ++k;
    }
}
gdjs.fase_324Code.GDPlataformaObjects1.length = k;
if (isConditionTrue_0) {
/* Reuse gdjs.fase_324Code.GDRoboObjects1 */
{for(var i = 0, len = gdjs.fase_324Code.GDRoboObjects1.length ;i < len;++i) {
    gdjs.fase_324Code.GDRoboObjects1[i].getBehavior("Flippable").flipX(true);
}
}
}

}


};gdjs.fase_324Code.mapOfGDgdjs_9546fase_9595324Code_9546GDPlayerObjects1Objects = Hashtable.newFrom({"Player": gdjs.fase_324Code.GDPlayerObjects1});
gdjs.fase_324Code.mapOfGDgdjs_9546fase_9595324Code_9546GDMaquita_95959595do_95959595tempoObjects1Objects = Hashtable.newFrom({"Maquita_do_tempo": gdjs.fase_324Code.GDMaquita_9595do_9595tempoObjects1});
gdjs.fase_324Code.asyncCallback14961652 = function (runtimeScene, asyncObjectsList) {
asyncObjectsList.restoreLocalVariablesContainers(gdjs.fase_324Code.localVariables);
gdjs.copyArray(runtimeScene.getObjects("Maquina_do_tempo_3"), gdjs.fase_324Code.GDMaquina_9595do_9595tempo_95953Objects3);
{for(var i = 0, len = gdjs.fase_324Code.GDMaquina_9595do_9595tempo_95953Objects3.length ;i < len;++i) {
    gdjs.fase_324Code.GDMaquina_9595do_9595tempo_95953Objects3[i].hide();
}
}
gdjs.fase_324Code.localVariables.length = 0;
}
gdjs.fase_324Code.idToCallbackMap.set(14961652, gdjs.fase_324Code.asyncCallback14961652);
gdjs.fase_324Code.eventsList2 = function(runtimeScene, asyncObjectsList) {

{


{
const parentAsyncObjectsList = asyncObjectsList;
{
const asyncObjectsList = gdjs.LongLivedObjectsList.from(parentAsyncObjectsList);
asyncObjectsList.backupLocalVariablesContainers(gdjs.fase_324Code.localVariables);
runtimeScene.getAsyncTasksManager().addTask(gdjs.evtTools.runtimeScene.wait(0), (runtimeScene) => (gdjs.fase_324Code.asyncCallback14961652(runtimeScene, asyncObjectsList)), 14961652, asyncObjectsList);
}
}

}


};gdjs.fase_324Code.asyncCallback14961212 = function (runtimeScene, asyncObjectsList) {
asyncObjectsList.restoreLocalVariablesContainers(gdjs.fase_324Code.localVariables);
gdjs.copyArray(runtimeScene.getObjects("Maquina_do_tempo_2"), gdjs.fase_324Code.GDMaquina_9595do_9595tempo_95952Objects2);
{for(var i = 0, len = gdjs.fase_324Code.GDMaquina_9595do_9595tempo_95952Objects2.length ;i < len;++i) {
    gdjs.fase_324Code.GDMaquina_9595do_9595tempo_95952Objects2[i].hide(false);
}
}

{ //Subevents
gdjs.fase_324Code.eventsList2(runtimeScene, asyncObjectsList);} //End of subevents
gdjs.fase_324Code.localVariables.length = 0;
}
gdjs.fase_324Code.idToCallbackMap.set(14961212, gdjs.fase_324Code.asyncCallback14961212);
gdjs.fase_324Code.eventsList3 = function(runtimeScene) {

{


{
{
const asyncObjectsList = new gdjs.LongLivedObjectsList();
asyncObjectsList.backupLocalVariablesContainers(gdjs.fase_324Code.localVariables);
runtimeScene.getAsyncTasksManager().addTask(gdjs.evtTools.runtimeScene.wait(2.5), (runtimeScene) => (gdjs.fase_324Code.asyncCallback14961212(runtimeScene, asyncObjectsList)), 14961212, asyncObjectsList);
}
}

}


};gdjs.fase_324Code.mapOfGDgdjs_9546fase_9595324Code_9546GDPlayerObjects1Objects = Hashtable.newFrom({"Player": gdjs.fase_324Code.GDPlayerObjects1});
gdjs.fase_324Code.mapOfGDgdjs_9546fase_9595324Code_9546GDMaquina_95959595do_95959595tempo_959595953Objects1Objects = Hashtable.newFrom({"Maquina_do_tempo_3": gdjs.fase_324Code.GDMaquina_9595do_9595tempo_95953Objects1});
gdjs.fase_324Code.asyncCallback14963164 = function (runtimeScene, asyncObjectsList) {
asyncObjectsList.restoreLocalVariablesContainers(gdjs.fase_324Code.localVariables);
{gdjs.evtTools.runtimeScene.replaceScene(runtimeScene, "Cutscene 5", false);
}
gdjs.fase_324Code.localVariables.length = 0;
}
gdjs.fase_324Code.idToCallbackMap.set(14963164, gdjs.fase_324Code.asyncCallback14963164);
gdjs.fase_324Code.eventsList4 = function(runtimeScene, asyncObjectsList) {

{


{
const parentAsyncObjectsList = asyncObjectsList;
{
const asyncObjectsList = gdjs.LongLivedObjectsList.from(parentAsyncObjectsList);
asyncObjectsList.backupLocalVariablesContainers(gdjs.fase_324Code.localVariables);
runtimeScene.getAsyncTasksManager().addTask(gdjs.evtTools.runtimeScene.wait(3), (runtimeScene) => (gdjs.fase_324Code.asyncCallback14963164(runtimeScene, asyncObjectsList)), 14963164, asyncObjectsList);
}
}

}


};gdjs.fase_324Code.asyncCallback14962412 = function (runtimeScene, asyncObjectsList) {
asyncObjectsList.restoreLocalVariablesContainers(gdjs.fase_324Code.localVariables);
gdjs.copyArray(asyncObjectsList.getObjects("Player"), gdjs.fase_324Code.GDPlayerObjects2);

{for(var i = 0, len = gdjs.fase_324Code.GDPlayerObjects2.length ;i < len;++i) {
    gdjs.fase_324Code.GDPlayerObjects2[i].deleteFromScene(runtimeScene);
}
}

{ //Subevents
gdjs.fase_324Code.eventsList4(runtimeScene, asyncObjectsList);} //End of subevents
gdjs.fase_324Code.localVariables.length = 0;
}
gdjs.fase_324Code.idToCallbackMap.set(14962412, gdjs.fase_324Code.asyncCallback14962412);
gdjs.fase_324Code.eventsList5 = function(runtimeScene) {

{


{
{
const asyncObjectsList = new gdjs.LongLivedObjectsList();
asyncObjectsList.backupLocalVariablesContainers(gdjs.fase_324Code.localVariables);
for (const obj of gdjs.fase_324Code.GDPlayerObjects1) asyncObjectsList.addObject("Player", obj);
runtimeScene.getAsyncTasksManager().addTask(gdjs.evtTools.runtimeScene.wait(1.5), (runtimeScene) => (gdjs.fase_324Code.asyncCallback14962412(runtimeScene, asyncObjectsList)), 14962412, asyncObjectsList);
}
}

}


};gdjs.fase_324Code.mapOfGDgdjs_9546fase_9595324Code_9546GDPlayerObjects1Objects = Hashtable.newFrom({"Player": gdjs.fase_324Code.GDPlayerObjects1});
gdjs.fase_324Code.mapOfGDgdjs_9546fase_9595324Code_9546GDRoboObjects1Objects = Hashtable.newFrom({"Robo": gdjs.fase_324Code.GDRoboObjects1});
gdjs.fase_324Code.asyncCallback14521676 = function (runtimeScene, asyncObjectsList) {
asyncObjectsList.restoreLocalVariablesContainers(gdjs.fase_324Code.localVariables);
gdjs.copyArray(asyncObjectsList.getObjects("Player"), gdjs.fase_324Code.GDPlayerObjects2);

{for(var i = 0, len = gdjs.fase_324Code.GDPlayerObjects2.length ;i < len;++i) {
    gdjs.fase_324Code.GDPlayerObjects2[i].deleteFromScene(runtimeScene);
}
}
{gdjs.evtTools.runtimeScene.pushScene(runtimeScene, "fase 4");
}
gdjs.fase_324Code.localVariables.length = 0;
}
gdjs.fase_324Code.idToCallbackMap.set(14521676, gdjs.fase_324Code.asyncCallback14521676);
gdjs.fase_324Code.eventsList6 = function(runtimeScene) {

{


{
{
const asyncObjectsList = new gdjs.LongLivedObjectsList();
asyncObjectsList.backupLocalVariablesContainers(gdjs.fase_324Code.localVariables);
for (const obj of gdjs.fase_324Code.GDPlayerObjects1) asyncObjectsList.addObject("Player", obj);
runtimeScene.getAsyncTasksManager().addTask(gdjs.evtTools.runtimeScene.wait(1.5), (runtimeScene) => (gdjs.fase_324Code.asyncCallback14521676(runtimeScene, asyncObjectsList)), 14521676, asyncObjectsList);
}
}

}


};gdjs.fase_324Code.eventsList7 = function(runtimeScene) {

{


let isConditionTrue_0 = false;
isConditionTrue_0 = false;
isConditionTrue_0 = gdjs.evtTools.runtimeScene.sceneJustBegins(runtimeScene);
if (isConditionTrue_0) {
{gdjs.evtTools.sound.playSound(runtimeScene, "4.mp3", true, 40, 1);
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

gdjs.copyArray(runtimeScene.getObjects("Engrenagem_"), gdjs.fase_324Code.GDEngrenagem_9595Objects1);
gdjs.copyArray(runtimeScene.getObjects("Player"), gdjs.fase_324Code.GDPlayerObjects1);

let isConditionTrue_0 = false;
isConditionTrue_0 = false;
isConditionTrue_0 = gdjs.evtTools.object.hitBoxesCollisionTest(gdjs.fase_324Code.mapOfGDgdjs_9546fase_9595324Code_9546GDPlayerObjects1Objects, gdjs.fase_324Code.mapOfGDgdjs_9546fase_9595324Code_9546GDEngrenagem_95959595Objects1Objects, false, runtimeScene, false);
if (isConditionTrue_0) {
/* Reuse gdjs.fase_324Code.GDEngrenagem_9595Objects1 */
gdjs.copyArray(runtimeScene.getObjects("Engrenagen"), gdjs.fase_324Code.GDEngrenagenObjects1);
{for(var i = 0, len = gdjs.fase_324Code.GDEngrenagem_9595Objects1.length ;i < len;++i) {
    gdjs.fase_324Code.GDEngrenagem_9595Objects1[i].deleteFromScene(runtimeScene);
}
}
{gdjs.evtTools.sound.playSound(runtimeScene, "metal.mp3", false, 40, 1);
}
{runtimeScene.getScene().getVariables().getFromIndex(0).add(1);
}
{for(var i = 0, len = gdjs.fase_324Code.GDEngrenagenObjects1.length ;i < len;++i) {
    gdjs.fase_324Code.GDEngrenagenObjects1[i].getBehavior("Text").setText("Engrenagens: " + runtimeScene.getScene().getVariables().getFromIndex(0).getAsString());
}
}
}

}


{

gdjs.copyArray(runtimeScene.getObjects("Robo"), gdjs.fase_324Code.GDRoboObjects1);

let isConditionTrue_0 = false;
isConditionTrue_0 = false;
for (var i = 0, k = 0, l = gdjs.fase_324Code.GDRoboObjects1.length;i<l;++i) {
    if ( gdjs.fase_324Code.GDRoboObjects1[i].getBehavior("Flippable").isFlippedX() ) {
        isConditionTrue_0 = true;
        gdjs.fase_324Code.GDRoboObjects1[k] = gdjs.fase_324Code.GDRoboObjects1[i];
        ++k;
    }
}
gdjs.fase_324Code.GDRoboObjects1.length = k;
if (isConditionTrue_0) {
/* Reuse gdjs.fase_324Code.GDRoboObjects1 */
{for(var i = 0, len = gdjs.fase_324Code.GDRoboObjects1.length ;i < len;++i) {
    gdjs.fase_324Code.GDRoboObjects1[i].getBehavior("PlatformerObject").simulateRightKey();
}
}

{ //Subevents
gdjs.fase_324Code.eventsList0(runtimeScene);} //End of subevents
}

}


{

gdjs.copyArray(runtimeScene.getObjects("Robo"), gdjs.fase_324Code.GDRoboObjects1);

let isConditionTrue_0 = false;
isConditionTrue_0 = false;
for (var i = 0, k = 0, l = gdjs.fase_324Code.GDRoboObjects1.length;i<l;++i) {
    if ( !(gdjs.fase_324Code.GDRoboObjects1[i].getBehavior("Flippable").isFlippedX()) ) {
        isConditionTrue_0 = true;
        gdjs.fase_324Code.GDRoboObjects1[k] = gdjs.fase_324Code.GDRoboObjects1[i];
        ++k;
    }
}
gdjs.fase_324Code.GDRoboObjects1.length = k;
if (isConditionTrue_0) {
/* Reuse gdjs.fase_324Code.GDRoboObjects1 */
{for(var i = 0, len = gdjs.fase_324Code.GDRoboObjects1.length ;i < len;++i) {
    gdjs.fase_324Code.GDRoboObjects1[i].getBehavior("PlatformerObject").simulateLeftKey();
}
}

{ //Subevents
gdjs.fase_324Code.eventsList1(runtimeScene);} //End of subevents
}

}


{

gdjs.copyArray(runtimeScene.getObjects("Maquita_do_tempo"), gdjs.fase_324Code.GDMaquita_9595do_9595tempoObjects1);
gdjs.copyArray(runtimeScene.getObjects("Player"), gdjs.fase_324Code.GDPlayerObjects1);

let isConditionTrue_0 = false;
isConditionTrue_0 = false;
isConditionTrue_0 = gdjs.evtTools.object.hitBoxesCollisionTest(gdjs.fase_324Code.mapOfGDgdjs_9546fase_9595324Code_9546GDPlayerObjects1Objects, gdjs.fase_324Code.mapOfGDgdjs_9546fase_9595324Code_9546GDMaquita_95959595do_95959595tempoObjects1Objects, false, runtimeScene, false);
if (isConditionTrue_0) {
isConditionTrue_0 = false;
{let isConditionTrue_1 = false;
isConditionTrue_0 = false;
{
{isConditionTrue_1 = (runtimeScene.getScene().getVariables().getFromIndex(0).getAsNumber() == 5);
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
/* Reuse gdjs.fase_324Code.GDMaquita_9595do_9595tempoObjects1 */
{for(var i = 0, len = gdjs.fase_324Code.GDMaquita_9595do_9595tempoObjects1.length ;i < len;++i) {
    gdjs.fase_324Code.GDMaquita_9595do_9595tempoObjects1[i].deleteFromScene(runtimeScene);
}
}

{ //Subevents
gdjs.fase_324Code.eventsList3(runtimeScene);} //End of subevents
}

}


{

gdjs.copyArray(runtimeScene.getObjects("Maquina_do_tempo_3"), gdjs.fase_324Code.GDMaquina_9595do_9595tempo_95953Objects1);
gdjs.copyArray(runtimeScene.getObjects("Player"), gdjs.fase_324Code.GDPlayerObjects1);

let isConditionTrue_0 = false;
isConditionTrue_0 = false;
isConditionTrue_0 = gdjs.evtTools.object.hitBoxesCollisionTest(gdjs.fase_324Code.mapOfGDgdjs_9546fase_9595324Code_9546GDPlayerObjects1Objects, gdjs.fase_324Code.mapOfGDgdjs_9546fase_9595324Code_9546GDMaquina_95959595do_95959595tempo_959595953Objects1Objects, false, runtimeScene, false);
if (isConditionTrue_0) {
isConditionTrue_0 = false;
{isConditionTrue_0 = (runtimeScene.getScene().getVariables().getFromIndex(0).getAsNumber() == 5);
}
}
if (isConditionTrue_0) {

{ //Subevents
gdjs.fase_324Code.eventsList5(runtimeScene);} //End of subevents
}

}


{

gdjs.copyArray(runtimeScene.getObjects("Player"), gdjs.fase_324Code.GDPlayerObjects1);
gdjs.copyArray(runtimeScene.getObjects("Robo"), gdjs.fase_324Code.GDRoboObjects1);

let isConditionTrue_0 = false;
isConditionTrue_0 = false;
isConditionTrue_0 = gdjs.evtTools.object.hitBoxesCollisionTest(gdjs.fase_324Code.mapOfGDgdjs_9546fase_9595324Code_9546GDPlayerObjects1Objects, gdjs.fase_324Code.mapOfGDgdjs_9546fase_9595324Code_9546GDRoboObjects1Objects, false, runtimeScene, false);
if (isConditionTrue_0) {
/* Reuse gdjs.fase_324Code.GDPlayerObjects1 */
{for(var i = 0, len = gdjs.fase_324Code.GDPlayerObjects1.length ;i < len;++i) {
    gdjs.fase_324Code.GDPlayerObjects1[i].getBehavior("Animation").setAnimationName("Death");
}
}

{ //Subevents
gdjs.fase_324Code.eventsList6(runtimeScene);} //End of subevents
}

}


{


let isConditionTrue_0 = false;
{
}

}


};

gdjs.fase_324Code.func = function(runtimeScene) {
runtimeScene.getOnceTriggers().startNewFrame();

gdjs.fase_324Code.GDNewSpriteObjects1.length = 0;
gdjs.fase_324Code.GDNewSpriteObjects2.length = 0;
gdjs.fase_324Code.GDNewSpriteObjects3.length = 0;
gdjs.fase_324Code.GDRoboObjects1.length = 0;
gdjs.fase_324Code.GDRoboObjects2.length = 0;
gdjs.fase_324Code.GDRoboObjects3.length = 0;
gdjs.fase_324Code.GDPlataformaObjects1.length = 0;
gdjs.fase_324Code.GDPlataformaObjects2.length = 0;
gdjs.fase_324Code.GDPlataformaObjects3.length = 0;
gdjs.fase_324Code.GDPltaforma_9595Objects1.length = 0;
gdjs.fase_324Code.GDPltaforma_9595Objects2.length = 0;
gdjs.fase_324Code.GDPltaforma_9595Objects3.length = 0;
gdjs.fase_324Code.GDNewSprite2Objects1.length = 0;
gdjs.fase_324Code.GDNewSprite2Objects2.length = 0;
gdjs.fase_324Code.GDNewSprite2Objects3.length = 0;
gdjs.fase_324Code.GDEngrenagem_9595Objects1.length = 0;
gdjs.fase_324Code.GDEngrenagem_9595Objects2.length = 0;
gdjs.fase_324Code.GDEngrenagem_9595Objects3.length = 0;
gdjs.fase_324Code.GDMaquita_9595do_9595tempoObjects1.length = 0;
gdjs.fase_324Code.GDMaquita_9595do_9595tempoObjects2.length = 0;
gdjs.fase_324Code.GDMaquita_9595do_9595tempoObjects3.length = 0;
gdjs.fase_324Code.GDMaquina_9595do_9595tempo_95952Objects1.length = 0;
gdjs.fase_324Code.GDMaquina_9595do_9595tempo_95952Objects2.length = 0;
gdjs.fase_324Code.GDMaquina_9595do_9595tempo_95952Objects3.length = 0;
gdjs.fase_324Code.GDMaquina_9595do_9595tempo_95953Objects1.length = 0;
gdjs.fase_324Code.GDMaquina_9595do_9595tempo_95953Objects2.length = 0;
gdjs.fase_324Code.GDMaquina_9595do_9595tempo_95953Objects3.length = 0;
gdjs.fase_324Code.GDPlayerObjects1.length = 0;
gdjs.fase_324Code.GDPlayerObjects2.length = 0;
gdjs.fase_324Code.GDPlayerObjects3.length = 0;
gdjs.fase_324Code.GDPlataforma_95951Objects1.length = 0;
gdjs.fase_324Code.GDPlataforma_95951Objects2.length = 0;
gdjs.fase_324Code.GDPlataforma_95951Objects3.length = 0;
gdjs.fase_324Code.GDPlataforma_95952Objects1.length = 0;
gdjs.fase_324Code.GDPlataforma_95952Objects2.length = 0;
gdjs.fase_324Code.GDPlataforma_95952Objects3.length = 0;
gdjs.fase_324Code.GDPlataforma_95953Objects1.length = 0;
gdjs.fase_324Code.GDPlataforma_95953Objects2.length = 0;
gdjs.fase_324Code.GDPlataforma_95953Objects3.length = 0;
gdjs.fase_324Code.GDPlataforma_95954Objects1.length = 0;
gdjs.fase_324Code.GDPlataforma_95954Objects2.length = 0;
gdjs.fase_324Code.GDPlataforma_95954Objects3.length = 0;
gdjs.fase_324Code.GDEscadaObjects1.length = 0;
gdjs.fase_324Code.GDEscadaObjects2.length = 0;
gdjs.fase_324Code.GDEscadaObjects3.length = 0;
gdjs.fase_324Code.GDEngrenagenObjects1.length = 0;
gdjs.fase_324Code.GDEngrenagenObjects2.length = 0;
gdjs.fase_324Code.GDEngrenagenObjects3.length = 0;
gdjs.fase_324Code.GDPlataforma_95955Objects1.length = 0;
gdjs.fase_324Code.GDPlataforma_95955Objects2.length = 0;
gdjs.fase_324Code.GDPlataforma_95955Objects3.length = 0;

gdjs.fase_324Code.eventsList7(runtimeScene);
gdjs.fase_324Code.GDNewSpriteObjects1.length = 0;
gdjs.fase_324Code.GDNewSpriteObjects2.length = 0;
gdjs.fase_324Code.GDNewSpriteObjects3.length = 0;
gdjs.fase_324Code.GDRoboObjects1.length = 0;
gdjs.fase_324Code.GDRoboObjects2.length = 0;
gdjs.fase_324Code.GDRoboObjects3.length = 0;
gdjs.fase_324Code.GDPlataformaObjects1.length = 0;
gdjs.fase_324Code.GDPlataformaObjects2.length = 0;
gdjs.fase_324Code.GDPlataformaObjects3.length = 0;
gdjs.fase_324Code.GDPltaforma_9595Objects1.length = 0;
gdjs.fase_324Code.GDPltaforma_9595Objects2.length = 0;
gdjs.fase_324Code.GDPltaforma_9595Objects3.length = 0;
gdjs.fase_324Code.GDNewSprite2Objects1.length = 0;
gdjs.fase_324Code.GDNewSprite2Objects2.length = 0;
gdjs.fase_324Code.GDNewSprite2Objects3.length = 0;
gdjs.fase_324Code.GDEngrenagem_9595Objects1.length = 0;
gdjs.fase_324Code.GDEngrenagem_9595Objects2.length = 0;
gdjs.fase_324Code.GDEngrenagem_9595Objects3.length = 0;
gdjs.fase_324Code.GDMaquita_9595do_9595tempoObjects1.length = 0;
gdjs.fase_324Code.GDMaquita_9595do_9595tempoObjects2.length = 0;
gdjs.fase_324Code.GDMaquita_9595do_9595tempoObjects3.length = 0;
gdjs.fase_324Code.GDMaquina_9595do_9595tempo_95952Objects1.length = 0;
gdjs.fase_324Code.GDMaquina_9595do_9595tempo_95952Objects2.length = 0;
gdjs.fase_324Code.GDMaquina_9595do_9595tempo_95952Objects3.length = 0;
gdjs.fase_324Code.GDMaquina_9595do_9595tempo_95953Objects1.length = 0;
gdjs.fase_324Code.GDMaquina_9595do_9595tempo_95953Objects2.length = 0;
gdjs.fase_324Code.GDMaquina_9595do_9595tempo_95953Objects3.length = 0;
gdjs.fase_324Code.GDPlayerObjects1.length = 0;
gdjs.fase_324Code.GDPlayerObjects2.length = 0;
gdjs.fase_324Code.GDPlayerObjects3.length = 0;
gdjs.fase_324Code.GDPlataforma_95951Objects1.length = 0;
gdjs.fase_324Code.GDPlataforma_95951Objects2.length = 0;
gdjs.fase_324Code.GDPlataforma_95951Objects3.length = 0;
gdjs.fase_324Code.GDPlataforma_95952Objects1.length = 0;
gdjs.fase_324Code.GDPlataforma_95952Objects2.length = 0;
gdjs.fase_324Code.GDPlataforma_95952Objects3.length = 0;
gdjs.fase_324Code.GDPlataforma_95953Objects1.length = 0;
gdjs.fase_324Code.GDPlataforma_95953Objects2.length = 0;
gdjs.fase_324Code.GDPlataforma_95953Objects3.length = 0;
gdjs.fase_324Code.GDPlataforma_95954Objects1.length = 0;
gdjs.fase_324Code.GDPlataforma_95954Objects2.length = 0;
gdjs.fase_324Code.GDPlataforma_95954Objects3.length = 0;
gdjs.fase_324Code.GDEscadaObjects1.length = 0;
gdjs.fase_324Code.GDEscadaObjects2.length = 0;
gdjs.fase_324Code.GDEscadaObjects3.length = 0;
gdjs.fase_324Code.GDEngrenagenObjects1.length = 0;
gdjs.fase_324Code.GDEngrenagenObjects2.length = 0;
gdjs.fase_324Code.GDEngrenagenObjects3.length = 0;
gdjs.fase_324Code.GDPlataforma_95955Objects1.length = 0;
gdjs.fase_324Code.GDPlataforma_95955Objects2.length = 0;
gdjs.fase_324Code.GDPlataforma_95955Objects3.length = 0;


return;

}

gdjs['fase_324Code'] = gdjs.fase_324Code;

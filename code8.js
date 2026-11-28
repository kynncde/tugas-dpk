gdjs.LEVEL_323Code = {};
gdjs.LEVEL_323Code.localVariables = [];
gdjs.LEVEL_323Code.idToCallbackMap = new Map();
gdjs.LEVEL_323Code.GDMULAIObjects1= [];
gdjs.LEVEL_323Code.GDMULAIObjects2= [];
gdjs.LEVEL_323Code.GDKEMBALIObjects1= [];
gdjs.LEVEL_323Code.GDKEMBALIObjects2= [];
gdjs.LEVEL_323Code.GDNewSprite2Objects1= [];
gdjs.LEVEL_323Code.GDNewSprite2Objects2= [];
gdjs.LEVEL_323Code.GDNewTexObjects1= [];
gdjs.LEVEL_323Code.GDNewTexObjects2= [];
gdjs.LEVEL_323Code.GDRPG_9595Urban_959532x32Objects1= [];
gdjs.LEVEL_323Code.GDRPG_9595Urban_959532x32Objects2= [];
gdjs.LEVEL_323Code.GDRPG_9595Urban_959516x16Objects1= [];
gdjs.LEVEL_323Code.GDRPG_9595Urban_959516x16Objects2= [];
gdjs.LEVEL_323Code.GDRPG_9595Urban_959532x33Objects1= [];
gdjs.LEVEL_323Code.GDRPG_9595Urban_959532x33Objects2= [];
gdjs.LEVEL_323Code.GDBuilding_9595RedObjects1= [];
gdjs.LEVEL_323Code.GDBuilding_9595RedObjects2= [];
gdjs.LEVEL_323Code.GDBuilding_9595OrangeObjects1= [];
gdjs.LEVEL_323Code.GDBuilding_9595OrangeObjects2= [];
gdjs.LEVEL_323Code.GDCanObjects1= [];
gdjs.LEVEL_323Code.GDCanObjects2= [];
gdjs.LEVEL_323Code.GDNewSpriteObjects1= [];
gdjs.LEVEL_323Code.GDNewSpriteObjects2= [];
gdjs.LEVEL_323Code.GDTree_9595OrangeObjects1= [];
gdjs.LEVEL_323Code.GDTree_9595OrangeObjects2= [];
gdjs.LEVEL_323Code.GDStallObjects1= [];
gdjs.LEVEL_323Code.GDStallObjects2= [];
gdjs.LEVEL_323Code.GDTrash_9595BagObjects1= [];
gdjs.LEVEL_323Code.GDTrash_9595BagObjects2= [];
gdjs.LEVEL_323Code.GDShelfObjects1= [];
gdjs.LEVEL_323Code.GDShelfObjects2= [];


gdjs.LEVEL_323Code.eventsList0 = function(runtimeScene) {

{

gdjs.copyArray(runtimeScene.getObjects("MULAI"), gdjs.LEVEL_323Code.GDMULAIObjects1);

let isConditionTrue_0 = false;
isConditionTrue_0 = false;
for (var i = 0, k = 0, l = gdjs.LEVEL_323Code.GDMULAIObjects1.length;i<l;++i) {
    if ( gdjs.LEVEL_323Code.GDMULAIObjects1[i].IsClicked(null) ) {
        isConditionTrue_0 = true;
        gdjs.LEVEL_323Code.GDMULAIObjects1[k] = gdjs.LEVEL_323Code.GDMULAIObjects1[i];
        ++k;
    }
}
gdjs.LEVEL_323Code.GDMULAIObjects1.length = k;
if (isConditionTrue_0) {
{gdjs.evtTools.runtimeScene.replaceScene(runtimeScene, "level tiga", false);
}
}

}


{

gdjs.copyArray(runtimeScene.getObjects("KEMBALI"), gdjs.LEVEL_323Code.GDKEMBALIObjects1);

let isConditionTrue_0 = false;
isConditionTrue_0 = false;
for (var i = 0, k = 0, l = gdjs.LEVEL_323Code.GDKEMBALIObjects1.length;i<l;++i) {
    if ( gdjs.LEVEL_323Code.GDKEMBALIObjects1[i].IsClicked(null) ) {
        isConditionTrue_0 = true;
        gdjs.LEVEL_323Code.GDKEMBALIObjects1[k] = gdjs.LEVEL_323Code.GDKEMBALIObjects1[i];
        ++k;
    }
}
gdjs.LEVEL_323Code.GDKEMBALIObjects1.length = k;
if (isConditionTrue_0) {
{gdjs.evtTools.runtimeScene.replaceScene(runtimeScene, "level dua", false);
}
}

}


{


let isConditionTrue_0 = false;
isConditionTrue_0 = false;
isConditionTrue_0 = gdjs.evtTools.runtimeScene.sceneJustBegins(runtimeScene);
if (isConditionTrue_0) {
{gdjs.evtTools.sound.playSoundOnChannel(runtimeScene, "boba date ♫ cute background music (royalty free).mp3", 1, true, 50, 1);
}
}

}


};

gdjs.LEVEL_323Code.func = function(runtimeScene) {
runtimeScene.getOnceTriggers().startNewFrame();

gdjs.LEVEL_323Code.GDMULAIObjects1.length = 0;
gdjs.LEVEL_323Code.GDMULAIObjects2.length = 0;
gdjs.LEVEL_323Code.GDKEMBALIObjects1.length = 0;
gdjs.LEVEL_323Code.GDKEMBALIObjects2.length = 0;
gdjs.LEVEL_323Code.GDNewSprite2Objects1.length = 0;
gdjs.LEVEL_323Code.GDNewSprite2Objects2.length = 0;
gdjs.LEVEL_323Code.GDNewTexObjects1.length = 0;
gdjs.LEVEL_323Code.GDNewTexObjects2.length = 0;
gdjs.LEVEL_323Code.GDRPG_9595Urban_959532x32Objects1.length = 0;
gdjs.LEVEL_323Code.GDRPG_9595Urban_959532x32Objects2.length = 0;
gdjs.LEVEL_323Code.GDRPG_9595Urban_959516x16Objects1.length = 0;
gdjs.LEVEL_323Code.GDRPG_9595Urban_959516x16Objects2.length = 0;
gdjs.LEVEL_323Code.GDRPG_9595Urban_959532x33Objects1.length = 0;
gdjs.LEVEL_323Code.GDRPG_9595Urban_959532x33Objects2.length = 0;
gdjs.LEVEL_323Code.GDBuilding_9595RedObjects1.length = 0;
gdjs.LEVEL_323Code.GDBuilding_9595RedObjects2.length = 0;
gdjs.LEVEL_323Code.GDBuilding_9595OrangeObjects1.length = 0;
gdjs.LEVEL_323Code.GDBuilding_9595OrangeObjects2.length = 0;
gdjs.LEVEL_323Code.GDCanObjects1.length = 0;
gdjs.LEVEL_323Code.GDCanObjects2.length = 0;
gdjs.LEVEL_323Code.GDNewSpriteObjects1.length = 0;
gdjs.LEVEL_323Code.GDNewSpriteObjects2.length = 0;
gdjs.LEVEL_323Code.GDTree_9595OrangeObjects1.length = 0;
gdjs.LEVEL_323Code.GDTree_9595OrangeObjects2.length = 0;
gdjs.LEVEL_323Code.GDStallObjects1.length = 0;
gdjs.LEVEL_323Code.GDStallObjects2.length = 0;
gdjs.LEVEL_323Code.GDTrash_9595BagObjects1.length = 0;
gdjs.LEVEL_323Code.GDTrash_9595BagObjects2.length = 0;
gdjs.LEVEL_323Code.GDShelfObjects1.length = 0;
gdjs.LEVEL_323Code.GDShelfObjects2.length = 0;

gdjs.LEVEL_323Code.eventsList0(runtimeScene);
gdjs.LEVEL_323Code.GDMULAIObjects1.length = 0;
gdjs.LEVEL_323Code.GDMULAIObjects2.length = 0;
gdjs.LEVEL_323Code.GDKEMBALIObjects1.length = 0;
gdjs.LEVEL_323Code.GDKEMBALIObjects2.length = 0;
gdjs.LEVEL_323Code.GDNewSprite2Objects1.length = 0;
gdjs.LEVEL_323Code.GDNewSprite2Objects2.length = 0;
gdjs.LEVEL_323Code.GDNewTexObjects1.length = 0;
gdjs.LEVEL_323Code.GDNewTexObjects2.length = 0;
gdjs.LEVEL_323Code.GDRPG_9595Urban_959532x32Objects1.length = 0;
gdjs.LEVEL_323Code.GDRPG_9595Urban_959532x32Objects2.length = 0;
gdjs.LEVEL_323Code.GDRPG_9595Urban_959516x16Objects1.length = 0;
gdjs.LEVEL_323Code.GDRPG_9595Urban_959516x16Objects2.length = 0;
gdjs.LEVEL_323Code.GDRPG_9595Urban_959532x33Objects1.length = 0;
gdjs.LEVEL_323Code.GDRPG_9595Urban_959532x33Objects2.length = 0;
gdjs.LEVEL_323Code.GDBuilding_9595RedObjects1.length = 0;
gdjs.LEVEL_323Code.GDBuilding_9595RedObjects2.length = 0;
gdjs.LEVEL_323Code.GDBuilding_9595OrangeObjects1.length = 0;
gdjs.LEVEL_323Code.GDBuilding_9595OrangeObjects2.length = 0;
gdjs.LEVEL_323Code.GDCanObjects1.length = 0;
gdjs.LEVEL_323Code.GDCanObjects2.length = 0;
gdjs.LEVEL_323Code.GDNewSpriteObjects1.length = 0;
gdjs.LEVEL_323Code.GDNewSpriteObjects2.length = 0;
gdjs.LEVEL_323Code.GDTree_9595OrangeObjects1.length = 0;
gdjs.LEVEL_323Code.GDTree_9595OrangeObjects2.length = 0;
gdjs.LEVEL_323Code.GDStallObjects1.length = 0;
gdjs.LEVEL_323Code.GDStallObjects2.length = 0;
gdjs.LEVEL_323Code.GDTrash_9595BagObjects1.length = 0;
gdjs.LEVEL_323Code.GDTrash_9595BagObjects2.length = 0;
gdjs.LEVEL_323Code.GDShelfObjects1.length = 0;
gdjs.LEVEL_323Code.GDShelfObjects2.length = 0;


return;

}

gdjs['LEVEL_323Code'] = gdjs.LEVEL_323Code;

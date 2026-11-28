gdjs.tentangCode = {};
gdjs.tentangCode.localVariables = [];
gdjs.tentangCode.idToCallbackMap = new Map();
gdjs.tentangCode.GDKEMBALIObjects1= [];
gdjs.tentangCode.GDKEMBALIObjects2= [];
gdjs.tentangCode.GDNewSprite2Objects1= [];
gdjs.tentangCode.GDNewSprite2Objects2= [];
gdjs.tentangCode.GDRPG_9595Urban_959532x32Objects1= [];
gdjs.tentangCode.GDRPG_9595Urban_959532x32Objects2= [];
gdjs.tentangCode.GDRPG_9595Urban_959516x16Objects1= [];
gdjs.tentangCode.GDRPG_9595Urban_959516x16Objects2= [];
gdjs.tentangCode.GDRPG_9595Urban_959532x33Objects1= [];
gdjs.tentangCode.GDRPG_9595Urban_959532x33Objects2= [];
gdjs.tentangCode.GDBuilding_9595RedObjects1= [];
gdjs.tentangCode.GDBuilding_9595RedObjects2= [];
gdjs.tentangCode.GDBuilding_9595OrangeObjects1= [];
gdjs.tentangCode.GDBuilding_9595OrangeObjects2= [];
gdjs.tentangCode.GDCanObjects1= [];
gdjs.tentangCode.GDCanObjects2= [];
gdjs.tentangCode.GDNewSpriteObjects1= [];
gdjs.tentangCode.GDNewSpriteObjects2= [];
gdjs.tentangCode.GDTree_9595OrangeObjects1= [];
gdjs.tentangCode.GDTree_9595OrangeObjects2= [];
gdjs.tentangCode.GDStallObjects1= [];
gdjs.tentangCode.GDStallObjects2= [];
gdjs.tentangCode.GDTrash_9595BagObjects1= [];
gdjs.tentangCode.GDTrash_9595BagObjects2= [];
gdjs.tentangCode.GDShelfObjects1= [];
gdjs.tentangCode.GDShelfObjects2= [];


gdjs.tentangCode.eventsList0 = function(runtimeScene) {

{

gdjs.copyArray(runtimeScene.getObjects("KEMBALI"), gdjs.tentangCode.GDKEMBALIObjects1);

let isConditionTrue_0 = false;
isConditionTrue_0 = false;
for (var i = 0, k = 0, l = gdjs.tentangCode.GDKEMBALIObjects1.length;i<l;++i) {
    if ( gdjs.tentangCode.GDKEMBALIObjects1[i].IsClicked(null) ) {
        isConditionTrue_0 = true;
        gdjs.tentangCode.GDKEMBALIObjects1[k] = gdjs.tentangCode.GDKEMBALIObjects1[i];
        ++k;
    }
}
gdjs.tentangCode.GDKEMBALIObjects1.length = k;
if (isConditionTrue_0) {
{gdjs.evtTools.runtimeScene.replaceScene(runtimeScene, "judul", false);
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

gdjs.tentangCode.func = function(runtimeScene) {
runtimeScene.getOnceTriggers().startNewFrame();

gdjs.tentangCode.GDKEMBALIObjects1.length = 0;
gdjs.tentangCode.GDKEMBALIObjects2.length = 0;
gdjs.tentangCode.GDNewSprite2Objects1.length = 0;
gdjs.tentangCode.GDNewSprite2Objects2.length = 0;
gdjs.tentangCode.GDRPG_9595Urban_959532x32Objects1.length = 0;
gdjs.tentangCode.GDRPG_9595Urban_959532x32Objects2.length = 0;
gdjs.tentangCode.GDRPG_9595Urban_959516x16Objects1.length = 0;
gdjs.tentangCode.GDRPG_9595Urban_959516x16Objects2.length = 0;
gdjs.tentangCode.GDRPG_9595Urban_959532x33Objects1.length = 0;
gdjs.tentangCode.GDRPG_9595Urban_959532x33Objects2.length = 0;
gdjs.tentangCode.GDBuilding_9595RedObjects1.length = 0;
gdjs.tentangCode.GDBuilding_9595RedObjects2.length = 0;
gdjs.tentangCode.GDBuilding_9595OrangeObjects1.length = 0;
gdjs.tentangCode.GDBuilding_9595OrangeObjects2.length = 0;
gdjs.tentangCode.GDCanObjects1.length = 0;
gdjs.tentangCode.GDCanObjects2.length = 0;
gdjs.tentangCode.GDNewSpriteObjects1.length = 0;
gdjs.tentangCode.GDNewSpriteObjects2.length = 0;
gdjs.tentangCode.GDTree_9595OrangeObjects1.length = 0;
gdjs.tentangCode.GDTree_9595OrangeObjects2.length = 0;
gdjs.tentangCode.GDStallObjects1.length = 0;
gdjs.tentangCode.GDStallObjects2.length = 0;
gdjs.tentangCode.GDTrash_9595BagObjects1.length = 0;
gdjs.tentangCode.GDTrash_9595BagObjects2.length = 0;
gdjs.tentangCode.GDShelfObjects1.length = 0;
gdjs.tentangCode.GDShelfObjects2.length = 0;

gdjs.tentangCode.eventsList0(runtimeScene);
gdjs.tentangCode.GDKEMBALIObjects1.length = 0;
gdjs.tentangCode.GDKEMBALIObjects2.length = 0;
gdjs.tentangCode.GDNewSprite2Objects1.length = 0;
gdjs.tentangCode.GDNewSprite2Objects2.length = 0;
gdjs.tentangCode.GDRPG_9595Urban_959532x32Objects1.length = 0;
gdjs.tentangCode.GDRPG_9595Urban_959532x32Objects2.length = 0;
gdjs.tentangCode.GDRPG_9595Urban_959516x16Objects1.length = 0;
gdjs.tentangCode.GDRPG_9595Urban_959516x16Objects2.length = 0;
gdjs.tentangCode.GDRPG_9595Urban_959532x33Objects1.length = 0;
gdjs.tentangCode.GDRPG_9595Urban_959532x33Objects2.length = 0;
gdjs.tentangCode.GDBuilding_9595RedObjects1.length = 0;
gdjs.tentangCode.GDBuilding_9595RedObjects2.length = 0;
gdjs.tentangCode.GDBuilding_9595OrangeObjects1.length = 0;
gdjs.tentangCode.GDBuilding_9595OrangeObjects2.length = 0;
gdjs.tentangCode.GDCanObjects1.length = 0;
gdjs.tentangCode.GDCanObjects2.length = 0;
gdjs.tentangCode.GDNewSpriteObjects1.length = 0;
gdjs.tentangCode.GDNewSpriteObjects2.length = 0;
gdjs.tentangCode.GDTree_9595OrangeObjects1.length = 0;
gdjs.tentangCode.GDTree_9595OrangeObjects2.length = 0;
gdjs.tentangCode.GDStallObjects1.length = 0;
gdjs.tentangCode.GDStallObjects2.length = 0;
gdjs.tentangCode.GDTrash_9595BagObjects1.length = 0;
gdjs.tentangCode.GDTrash_9595BagObjects2.length = 0;
gdjs.tentangCode.GDShelfObjects1.length = 0;
gdjs.tentangCode.GDShelfObjects2.length = 0;


return;

}

gdjs['tentangCode'] = gdjs.tentangCode;

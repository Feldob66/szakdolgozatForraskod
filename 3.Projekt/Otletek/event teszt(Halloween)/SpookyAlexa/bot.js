let isWaving = false; // Global variable to control the waving loop
let secretopen = false; // Global variable to control the secret bool
const mapRoomAdmins = [143776, 146314, 139503, Player.MemberNumber];
const mainMap = "N4Ig7iBcAsAMA0IAWU6IC4EsA2BTAzlCAGekATZxFAS2dcdYwOsuttON0UNUXe99adQAggzduI7VRtAXz6y6tau3yrV7RkK5zKOzs2Wt8Rtss1a5s3kultjLe6ykXddcv15VDJhxpoV8AC+GC0AwEEAsEFCowBIQUMA6EFDo2J8mRwio8MiI/FDtSlDAgBNC0IAPUMBL8FDABfBylLTiADtmptJA3Jl8gBDCsjKo0Pw6hzUGluaJ0KVuUN6+1VLFnJV2UIn1xuIpzgpQwEvgA73AJ+Aj0KOD04G+voG1ia2IyMAOEBfdWeK53OK+jfXQ0l+TVCTzIIN2vQ+JUKjV2jQA1wjEXDGv8Nukoi8wdcDl19ocToAL4HhSIRKMBk0y4T4oS6tNxkNhJNJd02TT+Oj6dOuZEhayZyLupDZm3aHKixQGWUyfKZKLWtwVHJ0oThxGRAt+kxaVLIOqVHM26vhLN+dwozRcTH1ZHhttV0pZtwtWVychYlmpdttwqFmtouSt1up6rVAM29yojTpXToVMDHNkfONgB/gVNRcNUqnRyhaeMe3aq1WlIalBIAllkaPEPV57hyJNwhbFx3UZoUOmNFxkK1wyi8OEq22LYdrIF0C2tztdpi9oVkXv/dVLHIKyXUF2ut3ztUI+cqtUooZk9kWRibvgzwtIgpRAdOv6rq46HtCkn6jZBwPxpGh19K8ITHqQYXvOCKhmBu4coEgTARy7qIuBpC9hUsFKuw3Yvkh4FwhUuFQcBkjeDOSEQTuOEofh1qEWwqq/nR5EURQMFwW6mg0YWZEQbhjFUXI5jeNuJG9oWZDcXI0GoRQrAUIi85ycJYlMc+tYYRh7oyUqyF4UxElSZ+rAgIgAD2ABGABWuAAMboIQkAgIAq+CACfgjmFIANkCAPfgkLFIAd+BecUgBb4B8ABFHy+R89nhYAQBD2RFrnRIU7mRZCgABMJCgAf4P5aUfBlWUfIAa9BeUlhSAG5AhSOdERyuX51U1bVHxVYAAUBuXV6XFIASEBPG1xS5XVgBGQMU8UfJ5xRFS1Y3FFVo3FMNkJhYFHzzQFPkjcUEURYUkWecNgAz0MUu3FIAB9DZdVPWFIAQ9BHYVK3FIAeoCAGyA4SFEUHyADSAXkdV1kKPcURzeVVHzJi1gAt8IUgBoEMdfk9Td1A3YUvmAx8U3FIAcIB1YtS3VWFI0xZCgBV8IUBX4wTZ15ZdxSg4AdfDg/lXl5YArfAHRTtUAOkADHMx8rOFOzhRxNVfPCONY2AAtAkKs4AY0CS5LXOFILszvIAbfCFIA9fB+UVeUFYUuN5YAZDB5UTdWC7NJ2FOtXl3YAAoB3V5ABpXOszbHxG6FhQI2t3ke8Uwui0LkKC85zm+f9hRpZFU2g9TmuFIAtfCawAQYUCdJ+NWW5advuQkchRZ4AIIA515qd1czxcc0L9moybtWs9XMtnX5BU6x8B365C9np9VJel35WMm+3GfGxbhR3VL1vHWlbfVWbxTJYA1fA62T4Vi+FheF0L0GAFfQfnizVq8h1PpsfKXg3Ve8Tyu4UZ8T+PuWe6Fvlsxz8XV8fHyD8Ub8WxPEP74fA3FC5hQ6ZAK8utGeq0V41R/mVFyi15pIzfq1XKfNTYRWpuDaOxQo6YOKKrAubdr7FGQbzHqONopOTGklPuB9F6tw2gAgmNNISRTSlQ8eZsoFI1qqNGKbCWHj0IQfZBPVOFqxDmI2hAiBERSIRtFqzC04HwinwiR7cw5cJ6iw02AASpRtUOHqIPvwmKSjTrIPsjIxGIjRoKMQbzD4cQkEAAKrpXU0d1L+vDqE0Oqmo6E10IYBLYeFKBI1fEbWYSHDRkM0ogAAL5AA==="; // Main map data string
let wavePhases = new Map();
wavePhases.set("1", "N4Ig7iBcCMAMA0IAWUAciAuBLANgUwGcoQBrgM5MqpIAnyyKGLrHzq3XKmOvmH7+9Fv2ZUyIRAHsARgCs8AYwxFIIQHQgAEy1rAH+BaNgVfB9h4ya1HTGzUc0adtqyYdm9l86dsGHIAL5A==");
wavePhases.set("2", wavePhases.get("1"));
wavePhases.set("3", "N4Ig7iBcCMAMA0IAWUAciAuBLANgUwGcoQBrgM4pKqoAnqzyKH7yrm3XLGGe33fG3IQPohEAewBGAKzwBjDEUghAdCAATDSsAf4BrWBV8F37DRjQeNr1B9Wq3WLRuyZ3nTx63rsgAvkA");
wavePhases.set("4", wavePhases.get("3"));
/* Add more tile data strings here.*/

let wavePhases2 = new Map();
wavePhases2.set("1", "N4Ig7iBcCMCsA0IAWVrUQFwJYBsCmAzlCABNnlkDrVFtdN9tl1dzbJz9lAS72y017d+DKkJEcKQvp0bl+A+dQVyObEIgD2AIwBWeAMYYikEABMLZwEAQZwB/glhw6u37ji6+uXAq+BfbPl6429h4WXpbOrvZhYQHOli5mXgAlMRZxMdE+diGRjsEJ7r6FRQ4hdvHZFXm2IAC+QA="); // Add tile data string here
wavePhases2.set("2", "N4Ig7iBcCMCsA0IAWVrUQFwJYBsCmAzlCABNnkkDrZ1Fd9ND9ltdASyy1U27x1awp9+XesOqiBZDpyk1BFTq1nyVTJSEQB7AEYArPAGMMRSCAAml84CAIc4A/wK48fW7Dp5bc2rgVfBvd365utg6elt5WLm4O4eGBLlau5t4AJbGW8bExvvahUU4hiR5+RcWOofYJOZX5diAAvkA"); // Add tile data string here
wavePhases2.set("3", "N4Ig7iBcCMCsA0IAWVrUQFwJYBsCmAzlCABNnkWVUkDrZd91VNDlASxx7UzZ3S+QG0+tVkN4d+rCi1mimlWUubKFSkIgD2AIwBWeAMYYikEABMLZwEAQZwB/glhw6u37ji6+uXAq+BfbPl6429h4WXpbOrvZhYQHOli5mXgAlMRZxwdE+diGRjsEJ7r6FRQ4hdvHZFXm2IAC+QA="); // Add tile data string here
wavePhases2.set("4", "N4Ig7iBcCMCsA0IAWVrUQFwJYBsCmAzlCABNnkWVVkDrt91lNdVzzASyS6+758w1p9+Lbl2Fcx5NjRGMmbaQNoz5k5iEQB7AEYArPAGMMRSCAAml84CAIc4A/wK48fW7Dp5bc2rgVfBvd365utg6elt5WLm4O4eGBLlau5t4AJbGW8bExvvahUU4hiR5+RcWOofYJOZX5diAAvkA"); // Add tile data string here

let wavePhases3 = new Map();
wavePhases3.set("1", "N4Ig7iBcDsA0IAsoEYDM8AuBLANgUwGcoRAwEDJIAmrqbaB12iuhh+xq1mzx7jn/+iHgB7AEYArPAGMMRSCAAmShYA/wVcvVqN6pYFXwLWq0bD+w5rNKVJg8YX7N2zafsgAvkA=="); // Add tile data string here
wavePhases3.set("2", "N4Ig7iBcDsA0IAsoEYDM8AuBLANgUwGcoRAwEDJIAmB1i2umuxp5l1+5mqzjnphxqiHgB7AEYArPAGMMRSCAAmShYA/wVcvVqN6pYFXwLWq0bD+w5rNKVJg8YX7N2zafsgAvkA=="); // Add tile data string here
wavePhases3.set("3", "N4Ig7iBcDsA0IAsoEYDM8AuBLANgUwGcoRAwEDJIAmB1i2umuxp5l1tlqhrr95keAPYAjAFZ4AxhiKQQAE3mzAH+BKFK5apXzAq+Drl61Xp161x+YsO6DsnWo1qjNkAF8gA="); // Add tile data string here
wavePhases3.set("4", "N4Ig7iBcDsA0IAsoEYDM8AuBLANgUwGcoRAwEDJIAmrqbaB1u+25l15htljm76keAPYAjAFZ4AxhiKQQAE3mzAH+BKFK5apXzAq+Drl61Xp161x+YsO6DsnWo1qjNkAF8gA="); // Add tile data string here

//these here
let bindCombo = new Map();
bindCombo.set("maleMummy", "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");
bindCombo.set("halfFemale", "pOWVOphqARlGpRlLGZKCAmZBJvMqZRTgb5EaVeYFhg6GOaWc6VhyNZ5qE9YRCYLaedyvLeGaFqeH2Xb+MOtZhA2kSTtOs7lvORAjEuK4UBAczYNBg14PwQVbWqABq+hyoy123dQFhqDyOiEfdyF4HAGBJNuu4YM+h7HsQp4FAOV43neD7TIDW2taD56Mj+f4AUBIFeBQ4GQXAJ3bhtWBqnOFjLCBxD5NChjqJkgiWCTL3EF9vDipTajUx90X0cCZOEBoLNs6qyEWJzagM/ozNUzYSiwfEiTJMhqEZMW2ShnkBQ4eelTVNRREqCRHRdD0fRa9JYxIpzjHzCxKxrBsWw7Nxhz4mc7AXFcom3uJzzUK8KmfN8vzLIpvBAibYJqWU0JO/COmouihmcTipmnOZJJWeStkGPZIwMiWzmsm5A2tt5DC+VAgr/gFYqSqg0rtHKCrIBFWAC9Fk0dnqiXIDaJpMF2s29l3GXFTl2VluIBX+oGo/teVdTRlVca1YmkCNQwaphlSGPK7m+aFpkPV51t/XVtuo4raNATjTFU2ITNaXzX4JgxGdVdzmqvkHtuACiWhuAhwhnUhKXcujIX4SgqHMZ4MA0RS24DLBC4BCaoHSN1Cg7VsLFA1lRd6LRiBtH1uRI2AxQ5mwYgSJiCwljW3YnbXY+xHaaUEi7YS1wARiSeJJUOskA7/CUlw8OkdNLRzUEiWOBkQTGVxDyJ2KdLLWQpFSTOtJs4HxZKgY+Hlr7an5GXfyYBArVzALXUKDcm4t3VG3OKHcDSD1tL3VKlp0p2OHs6XKK58o+knplIMzocjhkjHPSq1V4zL2TIgNeyE7TwFGIObMfjUC7y6vvXOaiKwFxPstEa2oZBF1itNPu99EL9kWjEH+Gg/5zkOg0YBQpFDS3gnLVIyC0LJO3lhNWmDKrYMaDrPWZFDaUWNr7OiZDZiWyoWxW2nF7b0N4k7JhCBXYiTYR7Dh3spLDO4fJQObCQ6bIERpOE2kRG6X0hiCRidpFmSJKneRGcaQnBUSklyGja5thvjokBlcLpGJCvXcKOxIpqi0VYlKuRu5gv7k4nuLiXSj09J4oqPiZ4BPnsEpe9UV4pgibgS8Zc2rxI6nvJWTlUmuXZBkoaY5VqelyTfTsDi5pFIWigKQI5hrjkiAAdgoP9WGADqASi/rwFEt5mAFhGKdc61dhAPSmNQdm+BvpJHMULKYItFXMGgjARVeANjUGICq5qlAOgID2EROVcpnqvRwca015rrVQDej0wa+MkHCGJnPem5NeYS32p5OmxRGbi1ZpLVVwtuYUz9TTZqaqubBr5pLCG9x7xdBhmDOceBBXimFaKu44qdCSooIBYCL0Lz1NlohJBTAWlK3QR03CmtiEutwfg/pFEwDdJoqbCY0xyHjL+JMjiXFZl8VOAspZrDbirIkusrh/ttm8ODspbtYdIQR0OQSYRoi9JxwuSZK5ycblyPTooh5Dlnn5wpZoyxJc/IV30a/GufywqKkBc3WNt6dTWPBRlO+jikrOORW4seE8kXT0JbPNFi8wAJkUEAA=")
bindCombo.set("femaleMummy", "NobwRA4gTg9grgBzALjASQC4FMC2AhGGDAZzABowA5AQxyxTABUYtHqF6KBhGAGxigpgYAMRcAjHgAsADgBiYALoUAIgEsAZhrUBjOLwwBPFOIBMFAAqwOUIynCNDHAEpYdAgCb2wRjl+TiAL6qmtp6BsbIpsFgXFDUGhjemLgMzKzsnFS09KgWMMTEWIVYHgAEAOrxCAhqAHYA5qSqxTpQaggYajB1DFXstY1lGAAWuEW8AG7FZdSwcHXl1HWGZQhQWKsa1Ly8WHXDMGVqJMPVZGXTUKvE/ADuvKse8fX1DcNjZXdqu7OLZbdqJM3h8sGUcPVyjANMdTsCdF0cMQLgAjNwwCFDDQCLBXWHENZYDDHGF1IhlDxYHbE76jAB05FifAEDDEklkCks1iwtkiVAEOB2jIAMjAdABrBiMqxqSbUbAoba8IoUFI4KwwGx2ZAgGKODgoOr6XgUfVYVzuKD+I27CgAWVwaKglDgOCdJgArABOGQyABs9sdPJodAYAAlqAtsOU7csWYFguBoPAkKg1XIsETGSHcmAVHAEWwDdxmYJkMI2dJ5EoQlpdPpteIAAxczU87UOJzm9FW7y+UooADMMXUdfC2oDYDDakpQli/FGoruPMZAGURixSMowKuifkinPhVgmlx+EUvNuAIK7GB3S8I2VYfe5YRHk9ngcUADSdUzvEZYYwA0XSfmA168HI8BQFuMRxAkSQ6ug2A4GkLBFlkOYMPuRQlOU/Q1G8zR5q07SdN0vSoPhgzvKM4xYFMMxzPA/zLKs6ybGUSp7AcGBHCcBIYOclw8jc9yPBSLx1CCtFfD8vB/OUgLAkMMmYlCML8ZcuiIsiZRou4mLvNiGx4ppHDEpoZRksSlLUrJ9KMjw/BlqIEhVpyYAalqfKUAKQoUKKEpSlysryrkSoqkhuBee2kS6qaXaGsaCUuD21rJWADpusGrrugE3q+" + bindCombo.get("halfFemale"));
bindCombo.set("firstVines", "NobwRAcghgtgpmAXGAEnGAHASgewwgGjAHEAnHAVwyTAEkAXdABTgBsA3ASwGcwiBhHKxykkwMAGIADAHYALPykBBMAF0iTcvlL0AnknAAVXfixwAxiIAmBsHvw3EARgC+RACKcAZl87mKrHpITkQA8uxwpKScVnCanCKcQYgATACsRACiPhb0YmD85PTmABa4+GpuBaRQXnmI4AzoNGiY5YRgmniRyZAiMFCsfGAAMjjmANY0w9DwNPwU0ZTcAAQAapwAdnC8Hjvm0Rj0CZs0hiU7cCtc26vcGKRwUFYr/ksU3Ky6BCsA7jUYDBbADmKyg5AomxeUE2unoJRBKy2SPoqwwUHhADoVudLtctjs/pxWKwVpscPQVqw4JTgTgVjhNuYrsj4XBOKQVsCavcfsdgSV6F8VtwAI4UOBwABeiKSaMe+gEQhENGk8kUSgIaoUyi1sh1Kg00XYGIQiC8g24cCIxlMFmsSE2AVYRCaMC62mSICqAFl0AAjSIQCgwQOiZxpACcAA5owA2Ih+0NB2Bm1BQSGMF4+mEqlxucCzNOtbDdFDg267EgQ6jIN2GETcHApYaCYTh8TajVqI3dHT6BpgW1wMyWUiOcD2OCOFJVTw+PwBZIhMDhSLRWLxRLJFIyLI5cz1cSFCmldo9sBKej0aL+iiMfK0bgoTgYcukSuVAQ1Oq2N0tdBSwqXtPQHPpSAGIYiDGSZpiIIt5kWBIPnWAkq3cfZDmORkzguK18VuEUHieF43mQz5vj+AEgU2UFwUoKEwVheFZU2FE0QxEpsVxfCbkJX5iVJclKWpWl6UZZkkTYtkOS5HkMD5TgBSFXQRXFSUZVo9iVmIxUCmVcNJH1DU9XVXUu2UYZ4hNB9zUta0hxMEd7XHR1nVdRh3S0HoB29RMAyDEMw2CKNYwTMAkzDBDkHLTNpxWHNyVEfNVCAA==");
bindCombo.set("finalVines", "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");

function placeObjectNoUpdate(x, y, objectId) {
    const idx = ChatRoomMapViewCoordinatesToIndex(x, y);
    ChatRoomData.MapData.Objects = ChatRoomData.MapData.Objects.substring(0, idx) + String.fromCharCode(objectId) + ChatRoomData.MapData.Objects.substring(idx + 1);
}
//placeObjectNoUpdate(0,0,1020)

function placejustUpdate() {
    ChatRoomMapViewUpdateRoomNext = 0;
    ChatRoomMapViewUpdateRoomSync();
}

function applyCombo(user, comboName) {
    const comboData = bindCombo.get(comboName);
    if (!comboData) {
        console.error(`Combo ${comboName} not found`);
        return 0;
    }

    const mainObject = JSON.parse(LZString.decompressFromBase64(comboData));
    let count = 0;

    if (ServerChatRoomGetAllowItem(Player, user)) {
        for (let i = 0; i < mainObject.length; i++) {
            if (mainObject[i].Group && mainObject[i].Group.startsWith("Item")) {
                const inventory = InventoryGet(user, mainObject[i].Group);
                const permission = user.PermissionItems[`${mainObject[i].ItemGroup}/${mainObject[i].ItemName}`]?.Permission;

                if (!inventory && !["Block", "Limited"].includes(permission)) {
                    mainObject[i].Craft = {
                        MemberNumber: 666,
                        MemberName: "Vamp",
                        Property: "Haunted"
                    };
                    InventoryWear(user, mainObject[i].Name, mainObject[i].Group, mainObject[i].Color, null, 1, mainObject[i].Craft, true);
                    count++;
                }
            }
        }
        ChatRoomCharacterUpdate(user);
    }
    return count;
}

function placeObject(x, y, objectId) {
    const idx = ChatRoomMapViewCoordinatesToIndex(x, y);
    ChatRoomData.MapData.Objects = ChatRoomData.MapData.Objects.substring(0, idx) + String.fromCharCode(objectId) + ChatRoomData.MapData.Objects.substring(idx + 1);
    ChatRoomMapViewUpdateRoomNext = 0;
    ChatRoomMapViewUpdateRoomSync();
}
//placeObject(0,0,1020)

function placeTile(x, y, tileId) {
    const idx = ChatRoomMapViewCoordinatesToIndex(x, y);
    ChatRoomData.MapData.Tiles = ChatRoomData.MapData.Tiles.substring(0, idx) + String.fromCharCode(tileId) + ChatRoomData.MapData.Tiles.substring(idx + 1);
    ChatRoomMapViewUpdateRoomNext = 0;
    ChatRoomMapViewUpdateRoomSync();
}
//placeTile(0,0,132)

function pasteMapArea(x, y, data) {
    let w = data.w;
    let h = data.h;
    let srcIdx = 0;
    for (let iy = y; iy < y + h; iy++) {
        for (let ix = x; ix < x + w; ix++) {
            let idx = ChatRoomMapViewCoordinatesToIndex(ix, iy);
            ChatRoomData.MapData.Tiles = ChatRoomData.MapData.Tiles.substring(0, idx) + data.tiles[srcIdx] + ChatRoomData.MapData.Tiles.substring(idx + 1);
            ChatRoomData.MapData.Objects = ChatRoomData.MapData.Objects.substring(0, idx) + data.objects[srcIdx] + ChatRoomData.MapData.Objects.substring(idx + 1);
            srcIdx++;
        }
    }
    ChatRoomMapViewUpdateRoomNext = 0;
    ChatRoomMapViewUpdateRoomSync();
}

function pasteMapAreaNoUpdate(x, y, data) {
    let w = data.w;
    let h = data.h;
    let srcIdx = 0;
    for (let iy = y; iy < y + h; iy++) {
        for (let ix = x; ix < x + w; ix++) {
            let idx = ChatRoomMapViewCoordinatesToIndex(ix, iy);
            ChatRoomData.MapData.Tiles = ChatRoomData.MapData.Tiles.substring(0, idx) + data.tiles[srcIdx] + ChatRoomData.MapData.Tiles.substring(idx + 1);
            ChatRoomData.MapData.Objects = ChatRoomData.MapData.Objects.substring(0, idx) + data.objects[srcIdx] + ChatRoomData.MapData.Objects.substring(idx + 1);
            srcIdx++;
        }
    }
}

function onlyUpdateMap() {
    ChatRoomMapViewUpdateRoomNext = 0;
    ChatRoomMapViewUpdateRoomSync();
}

function withinCoords(data, x, y, w, h) {
    const theirx = data.MapData.X;
    const theiry = data.MapData.Y;
    return (theirx >= x && theirx < x + w && theiry >= y && theiry < y + h);
}

function addChatMessage(msg) {
    var div = document.createElement("div");
    div.setAttribute('class', 'ChatMessage ChatMessageWhisper');
    div.setAttribute('data-time', ChatRoomCurrentTime());
    div.setAttribute('data-sender', Player.MemberNumber.toString());
    div.innerHTML = msg;

    var Refocus = document.activeElement.id == "InputChat";
    var ShouldScrollDown = ElementIsScrolledToEnd("TextAreaChatLog");
    if (document.getElementById("TextAreaChatLog") != null) {
        document.getElementById("TextAreaChatLog").appendChild(div);
        if (ShouldScrollDown) ElementScrollToEnd("TextAreaChatLog");
        if (Refocus) ElementFocus("InputChat");
    }
}

function ChatRoomSendWhisperBot(target, msg) {
    if (msg == "") {
        return;
    }
    msg = msg.replace(")", "）");
    if (target.MemberNumber == Player.MemberNumber) {
        addChatMessage(msg);
    } else {
        if (ChatRoomMapViewIsActive() && !ChatRoomMapViewCharacterOnWhisperRange(target) && msg[0] != "(") {
            msg = `(${msg})`;
        }
        const data = ChatRoomGenerateChatRoomChatMessage("Whisper", msg);
        data.Target = target.MemberNumber;
        ServerSend("ChatRoomChat", data);

        data.Sender = Player.MemberNumber;
        ChatRoomMessage(data);
        return true;
    }
}

function waver(start) {
    if (start && !isWaving) {
        isWaving = true;
        processWavesSequentially(0);
    } else if (!start && isWaving) {
        isWaving = false;
    }
}

function processWavesSequentially(index) {
    if (!isWaving) return;

    if (index < wavePhases.size) {
        console.log("Processing Wave #" + (index + 1));

        let savedMapString = wavePhases.get((index + 1).toString());
        let mapAreaCopy = JSON.parse(LZString.decompressFromBase64(savedMapString));
        pasteMapAreaNoUpdate(1, 29, mapAreaCopy);

        savedMapString = wavePhases2.get((index + 1).toString());
        mapAreaCopy = JSON.parse(LZString.decompressFromBase64(savedMapString));
        pasteMapAreaNoUpdate(25, 29, mapAreaCopy);

        savedMapString = wavePhases3.get((index + 1).toString());
        mapAreaCopy = JSON.parse(LZString.decompressFromBase64(savedMapString));
        pasteMapAreaNoUpdate(33, 16, mapAreaCopy);

        onlyUpdateMap();

        setTimeout(function () {
            processWavesSequentially(index + 1);
        }, 3333);
    } else {
        processWavesSequentially(0);
    }
}

function ChatRoomMessageBot(data) {
    if (data?.Type == "Status" || data?.Type == "Hidden") return;

    const SenderCharacter = ChatRoomCharacter.find(C => C.MemberNumber == data.Sender);
    if (!SenderCharacter || !data.Type) return;

    const cmd = data.Content.trim().split(/\s+/)[0].toLowerCase();
    const args = data.Content.trim().split(/\s+/).slice(1).join(' ');

    const isPlayer = SenderCharacter.MemberNumber == Player.MemberNumber;
    const isAdmin = mapRoomAdmins.includes(SenderCharacter.MemberNumber);

    if (data.Type == "Action" && isWaving && !isPlayer) {
        if (data.Content.includes("ServerEnter")) {
            ChatRoomSendWhisperBot(SenderCharacter, "Welcome esteemed guests, to The Haunted Mansion!\nWe hope you enjoy your stay, it may be longer than you intend!");
        } else if (data.Content.includes("ServerLeave") || data.Content.includes("ServerDisconnect")) {
            SenderCharacter.inCoffin = 0;
            SenderCharacter.inVines = 0;
            SenderCharacter.seenGuide = false;
        } else {
            console.log(`${CharacterNickname(SenderCharacter)} performed action: ${data.Content}`);
        }
    }

    if (cmd == "!start") {
        if (isAdmin) {
            let fullMap = JSON.parse(LZString.decompressFromBase64(mainMap));
            pasteMapArea(0, 0, fullMap);
            waver(true);
            ChatRoomSendWhisperBot(SenderCharacter, "Bot started.");
        } else {
            ChatRoomSendWhisperBot(SenderCharacter, "You are not a BOT admin.");
        }
    } else if (cmd == "!stop") {
        if (isAdmin) {
            waver(false);
            ChatRoomSendWhisperBot(SenderCharacter, "Bot stopped.");
        } else {
            ChatRoomSendWhisperBot(SenderCharacter, "You are not a BOT admin.");
        }
    }
}
ServerSocket.on("ChatRoomMessage", function (data) { ChatRoomMessageBot(data); });

ServerSocket.on("ChatRoomSyncMapData", function (data) { ChatRoomMapViewSyncMapDataBot(data); });

function ChatRoomMapViewSyncMapDataBot(data) {
    const MovingCharacter = ChatRoomCharacter.find(C => C.MemberNumber == data.MemberNumber);
    const object = ChatRoomMapViewGetObjectAtPos(data.MapData.X, data.MapData.Y);
    const tile = ChatRoomMapViewGetTileAtPos(data.MapData.X, data.MapData.Y);

    if (!MovingCharacter.inCoffin || isNaN(MovingCharacter.inCoffin)) {
        MovingCharacter.inCoffin = 0;
    } 
    
    if (!MovingCharacter.inVines || isNaN(MovingCharacter.inVines)) {
        MovingCharacter.inVines = 0;
    }

    if (MovingCharacter.seenGuide == undefined) {
        MovingCharacter.seenGuide = false;
    }

    if (!object || !tile) return;
    console.log("Did not return");

    console.log("Checking for permissions:" + ServerChatRoomGetAllowItem(Player, MovingCharacter));
    if (isWaving && ServerChatRoomGetAllowItem(Player, MovingCharacter)) {
        /*
        console.log("Checking for traps");
        console.log("Object ID: " + object.ID);
        console.log("Tile ID: " + tile.ID);
        console.log("Coords: " + data.MapData.X + ", " + data.MapData.Y);
        console.log("Within coffin and ankle coords: " + withinCoords(data, 1, 29, 10, 8));
        console.log("Within vine coords: " + withinCoords(data, 25, 29, 15, 11) || withinCoords(data, 33, 16, 7, 13));
        console.log("is this a coffin? " + (object.ID !== "1070"));
        console.log("should coffin trap work? " + (object.ID == "1070" && withinCoords(data, 1, 29, 10, 8)));
        */
        if (object.ID == "1070" && withinCoords(data, 1, 29, 10, 8)) {
            handleCoffinTrap(MovingCharacter);
        }
        console.log("is this a puddle? " + (tile.ID == "235" && object.ID !== "1070"));
        if (tile.ID == "235" && object.ID !== "1070" && withinCoords(data, 1, 29, 10, 8)) {
            handleAnkleTrap(MovingCharacter);
            console.log("vines can trigger");
        }
        console.log("is this a vine? " + (tile.ID == "215"));
        if (tile.ID == "215" && (withinCoords(data, 25, 29, 15, 11) || withinCoords(data, 33, 16, 7, 13))) {
            console.log("vines can trigger");
            handleVineTrap(MovingCharacter);
        }
        console.log("is this a chair? " + (object.ID == "150"));
        if (object.ID == "150" && ChatRoomMapViewGetObjectAtPos(data.MapData.X, data.MapData.Y-1).ID == "100") {
            //generate a random number between 0 and 1
            const random = Math.floor(Math.random() * 2);
            if (random == 0) {return;};//50% chance
            placeObject(data.MapData.X,data.MapData.Y-1,150);
            placeObject(data.MapData.X,data.MapData.Y,100);
            const Dictionary = new DictionaryBuilder().sourceCharacter(Player).targetCharacter(MovingCharacter).build();
            if (!MovingCharacter.IsKneeling()) {
                // If the character is standing, make them kneel
                ServerSend("ChatRoomChat", { Content: "HelpKneelDown", Type: "Action", Dictionary });
                PoseSetActive(MovingCharacter, "Kneel", false);
                ChatRoomCharacterUpdate(MovingCharacter);
            } else {
                // If the character is already kneeling, just log a message or not.. :P
                //console.log("The character is already kneeling, no further action needed.");
            }
            //wait a little before moving the chair back
            setTimeout(function () {
                canChairGoBack(function (result) {
                    if (result) {
                        console.log("The chair can now go back!");
                        placeObjectNoUpdate(data.MapData.X, data.MapData.Y, 150);
                        placeObjectNoUpdate(data.MapData.X, data.MapData.Y - 1, 100);
                    }
                }, data.MapData.X, data.MapData.Y);
            }, 10000); // 5000 milliseconds = 5 seconds
        }
        //open secret path
        let secretx = 4;
        let secrety = 8;
        if ((data.MapData.X == secretx && data.MapData.Y == secrety) && !secretopen) {
            placeTile(secretx-1, secrety, 230);
            secretopen = true;
            //send a message to the player when the secret path is opened because of the red carpet infront of the cabinet
            ChatRoomSendWhisperBot(MovingCharacter, "You can hear rumbling and suddenly the wall next to you opens up.\nBut should you go and find out what lies behind is up to you.\nHowever, you better hurry as this path might close right back up before you have a second to think.");//come back here
            setTimeout(function () {
                placeTile(secretx-1,secrety,1030);
                console.log(data.MapData.X,data.MapData.Y)
                console.log(data.MapData.X,data.MapData.Y-1)
                secretopen = false;
                console.log("Secret path closed");
            }, 3600); // 5000 milliseconds = 5 seconds
        }
        let guidex = 11;
        let guidey = 2;
        if (data.MapData.X == guidex && (data.MapData.Y == guidey || data.MapData.Y == guidey+1) && !MovingCharacter.seenGuide) {
            ChatRoomSendWhisperBot(MovingCharacter, "You overhear nearby spirits whisper about secrets in the park");
            MovingCharacter.seenGuide = true;
        }
    }
}

function canChairGoBack(callback, inputX, inputY) {
    let onTheChair = false;

    // loop through all the characters in the room
    for (let i = 0; i < ChatRoomData.Character.length; i++) {
        let character = ChatRoomCharacter.find(C => C.MemberNumber == ChatRoomData.Character[i].MemberNumber);

        // check if the character exists and their position matches (19, 3)
        if (character && character.MapData.Pos.X == inputX && character.MapData.Pos.Y == inputY) {
            onTheChair = true;
            break;  // Exit the loop if we found someone on the chair
        }
    }

    // If no one is on the chair, call the callback to indicate that the chair can go back
    if (!onTheChair) {
        callback(true);  // Trigger the callback when the chair can go back
    } else {
        // Otherwise, retry after a delay (keep checking every 500ms until the chair can go back)
        setTimeout(() => {
            canChairGoBack(callback, inputX, inputY);  // Recursively call the function again after 500ms
        }, 500);
    }
}

function handleCoffinTrap(character) {
    const ItemGroup = "ItemDevices";
    const ItemName = "Coffin";

    // Check if character is not already in a coffin
    if (!InventoryGet(character, ItemGroup)) {
        const permission = character.PermissionItems[`${ItemGroup}/${ItemName}`]?.Permission;
        if (!["Block", "Limited"].includes(permission)) {
            character.inCoffin++;

            // Equip coffin restraint on the character
            InventoryWear(character, ItemName, ItemGroup, null, null, 1, {
                TypeRecord: { typed: 1 },
                Name: "Vampire coffin.",
                Description: "A calm place to rest... for eternity.",
                MemberName: "Vamp",
                MemberNumber: 666,
                Property: "Haunted"
            }, true);
            ChatRoomCharacterUpdate(character);

            // After four times in the coffin, start mummification
            if (character.inCoffin >= 4) {
                let MummyCount = InventoryIsItemInList(character, "BodyUpper", ["FlatSmall", "FlatMedium"])
                    ? applyCombo(character, "maleMummy")
                    : applyCombo(character, "femaleMummy");

                if (MummyCount == 0) {
                    // Already mummified
                    ChatRoomSendWhisperBot(character, "You are already a mummy, were you looking for more bindings? ~Silly~");
                } else if (MummyCount > 0 && MummyCount < 6) {
                    //only some of the mummy bandages can be applied
                    ChatRoomSendWhisperBot(character, "Though you can't see, you feel your body being swallowed by bandages. Soon, movement becomes hard as the wrappings tighten around you and influence your mind. The bindings then stop, leaving you looking like a mummy.");
                } else if (MummyCount == 6) {
                    //all of the mummy bandages can be applied
                    ChatRoomSendWhisperBot(character, "Though you can't see, you feel your body being swallowed by bandages. Soon, movement becomes nearly impossible as the wrappings tighten around you and influence your mind. The bindings then stop, leaving you looking just like a real mummy."); //u can add linebreaks with adding: \n
                }
                character.inCoffin = character.inCoffin++;
            } else {
                // Trap message and release after 5 seconds
                ChatRoomSendWhisperBot(character, "You are now trapped inside the Vamp's coffin.");
                setTimeout(function () {
                    InventoryRemove(character, ItemGroup);
                    ChatRoomCharacterUpdate(character);
                    //coffin release message
                    ChatRoomSendWhisperBot(character, "The coffin opens. You can now run away.");
                }, 5000); // Release after 5 seconds
                character.inCoffin = character.inCoffin++;
            }
        }
    }
}


function handleAnkleTrap(character) {
    const ItemGroup = "ItemFeet";
    const ItemName = "OrnateAnkleCuffs";

    // Check if character is not already wearing ankle cuffs
    if (!InventoryGet(character, ItemGroup)) {
        const permission = character.PermissionItems[`${ItemGroup}/${ItemName}`]?.Permission;
        if (!["Block", "Limited"].includes(permission)) {
            InventoryWear(character, ItemName, ItemGroup, null, "#C7B683,#C7B683,#C72C2C", 1, {
                TypeRecord: { typed: 1 },
                Name: "Skeleton Cuffs.",
                Description: "A pair of skeleton hands that rise from the ground, interlocking to form a tight grip around your ankles.",
                MemberName: "Vamp",
                MemberNumber: 666,
                Property: "Possessed"
            }, true);
            ChatRoomCharacterUpdate(character);
            ChatRoomSendWhisperBot(character, "A pair of skeleton hands emerge from the dark soil. They climb up, interlocking with each other around your ankles, forming a tight bond.");
        }
    }
}


function handleVineTrap(character) {

    // Check how many times the character has been trapped by vines
    if (character.inVines <= 4) {
        let vineCount = applyCombo(character, "finalVines");
        if (vineCount == 0) {
            // Already fully tied
            ChatRoomSendWhisperBot(character, "You are fully tied with vines. No more can grab a hold of you. ~🌿🍃~");
        } else if (vineCount > 0 && vineCount < 6) {
            //only some of the vines can be applied
            ChatRoomSendWhisperBot(character, "The vines climb up, loosely wrapping around more of your body.");
        } else if (vineCount == 6) {
            //all of the final vines can be applied
            ChatRoomSendWhisperBot(character, "The vines overwelm you, wrapping and tightening around every part of your body, squeesing back with any resistance you put up.");
        }
        character.inVines = character.inVines++;
    } else {
        let vineCount = applyCombo(character, "firstVines");
        if (vineCount == 0) {
            // Already partially tied
            ChatRoomSendWhisperBot(character, "The vines curiously feel around your legs as you step over them.");
        } else if (vineCount == 1) {
            //here when not all of the first vines can be applies, but some
            ChatRoomSendWhisperBot(character, "The vines wrap around your legs, partially tying you.");
        } else if (vineCount == 2) {
            //message for when the vines are tied
            ChatRoomSendWhisperBot(character, "You are now partially tied by vines as they wrap around your legs.");
        } 
        character.inVines = character.inVines++;
    }
}

/*
For Property:

const CraftingPropertyMap = new Map([
    ["Normal", function(Item) { return true; }],
    ["Large", function(Item) { return CraftingItemHasEffect(Item, CommonKeys(SpeechGagLevelLookup)); }],
    ["Small", function(Item) { return CraftingItemHasEffect(Item, CommonKeys(SpeechGagLevelLookup)); }],
    ["Thick", function(Item) { return CraftingItemHasEffect(Item, [...CharacterBlindLevels.keys()]); }],
    ["Thin", function(Item) { return CraftingItemHasEffect(Item, [...CharacterBlindLevels.keys()]); }],
    ["Secure", function(Item) { return true; }],
    ["Loose", function(Item) { return true; }],
    ["Decoy", function(Item) { return true; }],
    ["Malleable", function(Item) { return true; }],
    ["Rigid", function(Item) { return true; }],
    ["Simple", function(Item) { return Item.AllowLock; }],
    ["Puzzling", function(Item) { return Item.AllowLock; }],
    ["Painful", function(Item) { return true; }],
    ["Comfy", function(Item) { return true; }],
    ["Strong", function(Item) { return Item.IsRestraint || (Item.Difficulty > 0); }],
    ["Flexible", function(Item) { return Item.IsRestraint || (Item.Difficulty > 0); }],
    ["Nimble", function(Item) { return Item.IsRestraint || (Item.Difficulty > 0); }],
    ["Arousing", function(Item) { return CraftingItemHasEffect(Item, ["Egged", "Vibrating"]); }],
    ["Dull", function(Item) { return CraftingItemHasEffect(Item, ["Egged", "Vibrating"]); } ],
    ["Heavy", function(Item) { return CraftingItemHasEffect(Item, ["Slow"]); }],
    ["Light", function(Item) { return CraftingItemHasEffect(Item, ["Slow"]); }],
]);
*/

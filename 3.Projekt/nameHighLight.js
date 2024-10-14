function ChatRoomMessageRunHandlers(type, data, sender, msg, metadata) {
    // Validate that the type is either 'pre' or 'post', and that data and sender are present
    if (!['pre', 'post'].includes(type) || !data || !sender) return;

    // Initialize a flag to track if the message should be ignored
    let isTroubled = false;

    // Ignore hidden messages by checking if data.Type is 'Hidden'
    if (data.Type == "Hidden") { isTroubled = true; }

    // Ignore messages from other players that have the same nickname as the player (to avoid confusion)
    if (data.Sender != Player.MemberNumber && CharacterNickname(ChatRoomCharacter.find(c => c.MemberNumber === data.Sender)) == CharacterNickname(Player)) { isTroubled = true; }

    // Get the player's nickname for further checks
    let keyword = CharacterNickname(Player);

    // If the metadata contains the ChatRoomName and it includes the player's nickname, mark the message as 'troubled'
    if (metadata && metadata.ChatRoomName && metadata.ChatRoomName.includes(keyword)) { isTroubled = true; }

    // If the sender is not the player, mark the message as 'troubled'
    if (sender != Player.MemberNumber) { isTroubled = true; }

    // If the message is not 'troubled', log the sender information
    if (!isTroubled) {
        console.log("sender:");
        console.log(sender);
    }

    // Gather the handlers for processing the message based on priority
    let handlers = ChatRoomMessageHandlers.filter(proc =>
        (type === "pre" && proc.Priority < 0) ||  // For 'pre' type, pick handlers with negative priority
        (type === "post" && proc.Priority >= 0)   // For 'post' type, pick handlers with non-negative priority
    );
    handlers.sort((a, b) => a.Priority - b.Priority); // Sort handlers by their priority

    // Original message for reference
    let originalMsg = msg;

    // Log relevant information for non-'troubled' messages
    if (!isTroubled) {
        if (type === "pre") {
            console.log("type: pre")
        } else if (type === "post") {
            console.log("type: post")
        }
        console.log("data:");
        console.log(data);
        if (metadata) {
            console.log("metadata:");
            console.log(metadata);
        } else {
            console.log("metadata: undefined");
        }
        console.log(originalMsg);
    }

    // Array to keep track of handlers that should be skipped
    let skips = [];

    // Check if the message contains the player's nickname (case insensitive)
    let keywordRegex = new RegExp(`(\\b${keyword}\\b)`, 'gi'); // Prepare regex for keyword

    // Get the sender's character information
    let senderCharacter = ChatRoomCharacter.find(c => c.MemberNumber === data.Sender);

    // If the message sender is not the player and it mentions the player's nickname, highlight the message
    if (senderCharacter && data.Sender !== Player.MemberNumber && msg.toLowerCase().includes(keyword.toLowerCase())) {
        // Get the sender's nickname and label color
        let start = CharacterNickname(senderCharacter);
        let labelColor = senderCharacter.LabelColor; // Sender's label color
        let mentionColor = Player.LabelColor; // Player's label color for mention

        // Highlight the keyword (player's nickname) in the message
        let highlightedMsg = msg.replace(
            keywordRegex,
            `<span style='color: ${mentionColor} ; font-weight:bold;'>$1</span>`
        );
        highlightedMsg = highlightedMsg.replace(
            keywordRegex,
            (match) => match.charAt(0).toUpperCase() + match.slice(1)
        );

        // Log the highlighted message
        if (!isTroubled) {
            console.log("Highlighting message:");
            console.log(highlightedMsg);
        }

        let whisperTypeMsg;
        let wExists = false;

        // Check for a command with the tag 'w'
        for (let i = 0; i < Commands.length; i++) {
            if (Commands[i].Tag === "w") {
                wExists = true;
                break;
            }
        }

        console.log("wExists:");
        console.log(wExists);

        // Determine the type of whisper message
        if (wExists) {
            whisperTypeMsg = "w " + CharacterNickname(senderCharacter);
        } else {
            whisperTypeMsg = "whisper " + data.Sender;
        }

        // Construct final message based on data.Type (can be "Chat", "Action", "Emote", or "Whisper")
        let finalMsg;
        if (data.Type == "Chat") {
            // Chat: Regular message with the sender's name and highlighted keyword
            finalMsg = `<span style='color:${labelColor}; text-shadow: 0.05em 0.05em black; white-space: nowrap; cursor: pointer;' onmouseover="this.style.textShadow='0.05em 0.05em ${senderCharacter.LabelColor}'; this.style.color='black';" onmouseout="this.style.textShadow='0.05em 0.05em black'; this.style.color='${labelColor}';" onclick='window.CommandSet("${whisperTypeMsg}}")'>${start}</span><span style='color: black;'>: </span>${highlightedMsg}`;
        } else if (data.Type == "Action") {
            // Action: Grey text with sender's label color highlighted
            finalMsg = `<span style='color: grey;'>(${highlightedMsg})</span>`;
        } else if (data.Type == "Emote") {
            if (!data.Content.startsWith("*")) {
                // Emote with metadata: Italic text with a light background mix
                //
                finalMsg = `<div class='ChatMessageCustome' style='color: grey; background-color: color-mix(in srgb, white 90%, ${labelColor} 10%);'><span style='font-style: italic;'>${highlightedMsg}*</span></div>`;
            } else {
                // Emote without metadata: Simple italic text
                finalMsg = `<div class='ChatMessageCustome' style='color: grey; background-color: color-mix(in srgb, white 90%, ${labelColor} 10%);'><span style='font-style: italic;'>*${start} ${highlightedMsg}*</span></div>`;
            }
        } else if (data.Type == "Whisper") {
            // Whisper: Italic with silver text and special emoji
            finalMsg = `<span style='color: #808181;'><span style='cursor: pointer; font-size: 0.9em;' onclick='window.CommandSet("${whisperTypeMsg}")'>↩️</span><span style='font-style: italic;'>Whisper from</span> <span style='color:${labelColor}; text-shadow: 0.05em 0.05em black; white-space: nowrap; cursor: pointer; font-style: italic;' onmouseover="this.style.textShadow='0.05em 0.05em ${labelColor}'; this.style.color='black';" onmouseout="this.style.textShadow='0.05em 0.05em black'; this.style.color='${labelColor}';" onclick='window.CommandSet("${whisperTypeMsg}")'>${start}</span><span style='font-style: italic;'>: </span><span style='font-style: italic;'>${highlightedMsg}</span></span>`;
        } else if (data.Type == "Activity") {
            // Activity: Grey text with sender's label color highlighted
            finalMsg = `<div class='ChatMessageCustome' style='color: grey; background-color: color-mix(in srgb, white 90%, ${labelColor} 10%);'><span style='font-style: italic;'>(${highlightedMsg})</span></div>`;

            // If the sender is not the player or it's a post-processing type, send the highlighted message
            if (sender != Player.MemberNumber || type === "post") {
                ChatRoomSendLocal(finalMsg);
                console.log("Sent highlighted message to chat.");
            }

            return true; // Indicate that the message has been handled
        }

        // Process message through handlers
        for (let handler of handlers) {
            if (skips.some(s => s(handler))) continue;

            let ret = handler.Callback(data, sender, msg, metadata);

            if (typeof ret === "boolean") {
                if (ret) return true; // Stop processing if handler returned true
            } else if (typeof ret === "object") {
                let { msg: newMsg, skip } = ret;
                if (newMsg) msg = newMsg;
                if (skip) skips.push(skip);
            }
        }

        // Return the transformed message or indicate that no transformation was needed
        return msg === originalMsg ? false : msg;
    }
}

if (true) {
    ChatRoomSendLocal("", 1);
}

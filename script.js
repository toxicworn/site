/* Cortex documentation — interface language follows the browser language. */
(() => {
  "use strict";

  /* ------------------------------------------------------------------
     Localization dictionary (English).
     Russian text lives in index.html and is used as-is for "ru".
     ------------------------------------------------------------------ */
  const english = {
    "mc_paper": "Paper",
  "mc_amethyst_shard": "Amethyst shard",
  "mc_blue_dye": "Blue dye",
  "blueprint_scrollAria": "Crafting recipe for Blueprint Scroll",
  "blueprint_scrollDesc": "Save a build and reuse it without an API call. Hover over the scroll to see dimensions and materials.",
  "blueprint_scroll": "Blueprint Scroll",
  "blueprint_scroll0": "With no task running, select opposite corners with the Controller. Right-click with an empty scroll.",
  "blueprint_scroll1": "Stay within 96 blocks per axis and 60,000 cells in total. The scroll skips container contents, fluids and TNT.",
  "blueprint_scroll2": "Right-click the ground with the recorded scroll. Check the site and materials, then type <code>!confirm</code>. Cortex AI uses supplies from its bag and linked chests.",
  "blueprint_scroll3": "Shift + right-click your companion to store the scroll. Type <code>!scroll</code> and select a site with the Controller. To erase a held scroll, Shift + right-click in the air twice within three seconds.",
  "s16Title": "Blueprint Scroll",
  "mc_redstone": "Redstone dust",
  "mc_ender_pearl": "Ender pearl",
  "mc_iron_ingot": "Iron ingot",
  "cortex_beaconAria": "Crafting recipe for Cortex Beacon",
  "cortex_beaconDesc": "Recall your companion. Each beacon has 32 uses and a five-second cooldown.",
  "cortex_beacon": "Cortex Beacon",
  "cortex_beacon0": "Right-click your companion. Check their name in the beacon tooltip.",
  "cortex_beacon1": "Right-click in the air or on a block. You need a safe spot nearby in the same dimension. The beacon cannot revive a fallen companion.",
  "cortex_beacon2": "Repair the beacon at an anvil with an amethyst shard or an ender pearl.",
  "s17Title": "Cortex Beacon",
  "update240": "Press <code>G</code> to browse commands by category. Assign shortcuts for the bag and task cancellation in Controls. Both start unbound.",
  "update241": "The inventory has 36 bag slots, four armor slots and two hand slots. Removing armor manually disables auto-equip. Use <code>!equip armor</code> to enable it again.",
  "update242": "The companion waits for attacks to recharge, adjusts distance, attempts critical hits and switches to an axe against shields. At low health, it retreats and stops to eat.",
  "update243": "Pack spare weapons, food, cobwebs and ender pearls. Weapons, shields and armor wear out. Mace, wind charge and elytra combos are experimental.",
  "s24Title": "Inventory, controls and combat",
  "update340": "Choose from 44 local building types. Materials vary by biome. Designs now include revised pitched roofs, shutters, stairs, lighting and furnishings for workshops, libraries and temples.",
  "update341": "Use <code>!undo</code> to restore terrain removed during site preparation. Blocks changed after construction may stay in place.",
  "update342": "Create designs include revised water wheels, millstone and press connections and workshop drives. Assemble the Aeronautics airship manually once the hull is built.",
  "s34Title": "Building and undo",
  "update350": "Fixed lost bag contents on world reload and a crash involving villagers. A broken plate preserves companion memory. The owner can place another plate or use a Cortex AI egg.",
  "update351": "Tree and ore searches run across multiple ticks. Pathfinding runs less often. Controller outlines, task indicators and Jade displays have been updated. Double slabs now use the correct material count.",
  "update352": "Cortex ignores late responses after key or provider changes. CortexLog writes and exports in the background. It keeps all 4 MiB log parts unless you set a limit. You can opt out of CortexLog at startup.",
  "s35Title": "World saves and performance",
  "newCmd0": "Use the first recorded scroll in the bag",
  "newCmd1": "Confirm construction",
  "newCmd2": "Enable automatic armor equipping",
  "newCmd3": "Undo construction",
  "link1-6": "Blueprint Scroll",
  "link1-7": "Cortex Beacon",
  "link2-4": "Combat & gear",
  "link3-4": "Building",
  "link3-5": "Fixes",
  "whatsNew": "What’s new",
    findTitle: "Search the guide", findHint: "Command, topic or error code",
    clearQuery: "Clear search", toTop: "Back to top", copy: "Copy", copied: "Copied",
    failed: "Copy failed. Text selected.", hits: "Sections found",
    empty: "No matches. Try another command or code.",
    downloadMod: "Download the mod on GitHub",
    githubLink: "Download the mod on GitHub <span>↗</span>",
    ariaHome: "Cortex — back to top",
    ariaNav: "Main navigation",
    ariaRecipeEgg: "Crafting recipe for the Cortex AI spawn egg",
    ariaRecipeController: "Crafting recipe for Controller",
    ariaRecipePlate: "Crafting recipe for Spawn plate",
    brandSubtitle: "AI assistant for Minecraft",
    docsLabel: "Documentation",
    tabApi: "API & Setup",
    tabGuide: "Guide",
    tabPrivacy: "Privacy",
    apiEyebrow: "GETTING STARTED",
    apiTitle: "Bring intelligence<br><span class=\"text-gradient\">into your world</span>",
    apiLead: "You need a provider key to chat with the AI. Built-in commands, scrolls and beacons work locally. Choose a provider and enter your key in the game.",
    providersEyebrow: "PROVIDERS",
    providersTitle: "Where to get an API key",
    freeNote: "Free options",
    groqDescription: "Create an account and generate an API key in the GroqCloud dashboard.",
    googleDescription: "Create an API key in Google AI Studio and select a model available to that key.",
    getKey: "Get API key",
    providerNote: "Model availability and usage limits depend on the selected service and API key.",
    setupEyebrow: "QUICK START",
    setupTitle: "First launch",
    installTitle: "Install the mod",
    installText: "Minecraft Java 1.21.1 · Java 21 · NeoForge 21.1.172+ (21.1 series). Back up your world. Replace the old Cortex JAR in <code>mods</code> and install GeckoLib 4.9.6, Cloth Config 15.0.166 and Jade 15.10.6.",
    welcomeTitle: "Complete the Welcome window",
    welcomeText: "The Cortex welcome window appears on the first launch. Paste your API key and choose a model if the service provides a model list.",
    welcomeHint: "Enter the key yourself. It should not appear in chat or logs. Do not publish it.",
    settingsTitle: "Open Cortex settings",
    settingsText: "Click the gear icon in the Minecraft main menu next to Singleplayer. You can replace the API key or model, change the assistant's nickname (default: <strong>Cortex</strong>; default skin: Steve), and upload a PNG skin.",
    tagApi: "API key", tagModel: "Model", tagNick: "Nickname", tagSkin: "PNG skin",
    usageTitle: "API usage monitoring",
    usageText: "At 50% usage or higher, Cortex posts a warning in chat and offers to switch to a lighter model, when one is available. Reply <code>Y</code> to confirm or <code>N</code> to decline. Error 106 appears when the limit reaches 100%.",
    aboutEyebrow: "ABOUT THE PROJECT",
    aboutText: "Cortex is an AI assistant for Minecraft on NeoForge 1.21.1. It accepts written chat commands and helps with building, resource gathering, crafting, Create schematics, and Create add-ons. The mod includes two assistants: resource-dependent Cortex AI for Survival and Cortex Almighty for Creative mode.",
    featureChat: "Chat commands", featureBuild: "Building", featureCreate: "Create & add-ons", featureLan: "LAN support",
    supportLink: "Support the developer <span>↗</span>",
    issueLink: "Report an issue / suggest an idea <span>↗</span>",
    downloadLink: "Download the mod <span>↗</span>",
    guideEyebrow: "USER GUIDE",
    guideTitle: "Explore everything<br><span class=\"text-gradient\">Cortex can do</span>",
    guideLead: "From spawning your assistant for the first time to building complex Create mechanisms. Use the contents to jump to a chapter or read the guide from top to bottom.",
    tocEyebrow: "QUICK NAVIGATION", tocTitle: "Contents",
    chapterEyebrow: "CHAPTER",
    chapter1Title: "Assistant types and items",
    chapter2Title: "Commands, Controller & LAN",
    chapter3Title: "Create, schematics & add-ons",
    chapter4Title: "Troubleshooting and error codes",
    s11Title: "Two types of assistants",
    survivalBadge: "SURVIVAL AND CREATIVE",
    survivalText: "The standard assistant. Available in Survival and Creative mode and crafted using a recipe. It needs materials: it tells you in chat which items and quantities are required, and can collect resources from a chest using the Controller.",
    survivalFeature1: "Can die; its inventory is not saved on death.",
    survivalFeature2: "Respawns at its linked Spawn plate.",
    survivalFeature3: "Can be given potions.",
    survivalFeature4: "Needs a sword or an axe in its inventory to attack.",
    creativeBadge: "CREATIVE MODE ONLY",
    almightyText: "The Creative-mode assistant. It takes required blocks and items from thin air, needs no materials, and is invulnerable. It can hold any item requested by its owner.",
    almightyFeature1: "Invulnerable and cannot be killed.",
    almightyFeature2: "Does not need resources or chests.",
    almightyFeature3: "Does not need a weapon to attack.",
    almightyFeature4: "Its spawn egg is available in the mod's Creative inventory tab.",
    eggTextureNote: "Both spawn eggs use the vanilla spawn-egg texture. No custom egg texture is required.",
    s12Title: "Crafting the Cortex AI spawn egg",
    recipeLabel: "CRAFTING RECIPE",
    cortexEggName: "Cortex AI spawn egg",
    cortexEggText: "Recipe for creating the standard assistant for Survival.",
    carvedPumpkin: "Carved pumpkin",
    ironBlock: "Block of iron",
    redstoneBlock: "Block of redstone",
    amethystShard: "Amethyst shard",
    s13Title: "Crafting the Controller",
    controllerRecipeText: "An item used to select areas, interact with chests, and control the assistant.",
    stick: "Stick",
    controllerTextureNote: "Uses the vanilla stick texture with an enchantment glint. No custom texture is added.",
    s14Title: "Crafting the Spawn plate",
    spawnPlateRecipeText: "A plate where a linked Cortex AI can respawn after death.",
    redstoneDust: "Redstone dust",
    stonePressurePlate: "Stone pressure plate",
    spawnTextureNote: "The block uses the vanilla pressure-plate texture.",
    s15Title: "Linking a Spawn plate and respawning",
    bindStep1: "Hold the Spawn plate in your hand.",
    bindStep2: "Right-click the assistant you want to link it to. The plate will remember that assistant.",
    bindStep3: "Place the Spawn plate wherever it is convenient.",
    bindStep4: "A chat message confirms that the assistant can now respawn at this plate.",
    respawnNote: "When a linked Cortex AI dies, it respawns at the Spawn plate with an empty inventory.",
    s21Title: "Controlling the assistant through chat",
    chatPrefixText: "Send commands as normal text messages in chat, starting with an exclamation mark <code>!</code>. Russian and English commands work regardless of the Minecraft language. Voice chat and TTS are not used.",
    cmdBuild: "Build a house", cmdBuildEn: "The same command in English", cmdBridge: "Build a bridge across a river", cmdDig: "Dig an area of the specified size", cmdGather: "Gather resources", cmdBring: "Bring an item", cmdTorches: "Place torches", cmdDigDown: "Dig downward", cmdFollow: "Follow the player", cmdDefend: "Protect the player", cmdAttack: "Attack the selected entity", cmdHold: "Hold an item", cmdCraft: "Craft an item from Create", cmdWorkbench: "Craft a crafting table", cmdMine: "Mine down and collect the requested amount", cmdAirship: "Build an airship hull",
    autocompleteTitle: "Autocomplete",
    autocompleteText: "Suggestions appear when you type <code>!</code>, similar to vanilla commands. The suggestion list does not limit what the assistant can understand.",
    languageTitle: "Command language",
    languageText: "Suggestions use the Minecraft language, but Russian and English commands are always supported.",
    stopDesc: "Stop the current task", cancelDesc: "Cancel the action", continueDesc: "Resume work",
    contextNote: "Cortex takes the command context into account. If a task is unclear, the assistant asks for clarification.",
    s22Title: "All Controller actions",
    selectAreaTitle: "Select an area — right-click blocks",
    selectAreaText: "For tasks that need a location or boundaries (such as a house, bridge, wall, pit, or tunnel), hold the Controller. Right-click the first block to set the start point, then right-click the second block to set the end point. The selected area is highlighted.",
    takeChestTitle: "Take resources — Shift + right-click a chest",
    takeChestText: "Cortex AI walks to the chest, takes the items needed for the task, and then starts working. This action works with both assistant versions.",
    putChestTitle: "Unload inventory — right-click a chest",
    putChestText: "With a normal right-click, the chest does not open. The assistant places every item from its inventory into the chest.",
    despawnTitle: "Return the assistant to an egg — Shift + right-click it",
    despawnText: "The assistant disappears and leaves its spawn egg behind. Pick up the egg and use it to spawn the assistant again.",
    targetTitle: "Choose an attack target — hit an entity with the Controller",
    targetText: "Cortex AI protects its owner from the selected entity only if it has a sword or axe in its inventory; without a weapon, nothing happens. Cortex Almighty attacks immediately and does not need a weapon.",
    controllerNoNeed: "The Controller is not needed for commands that do not require coordinates, such as “follow”, “defend”, “attack a mob”, “hold an item”, “bring something from a chest”, “craft”, or “go mining”.",
    s23Title: "Local network (LAN) play",
    oneNpcTitle: "One assistant per server",
    oneNpcText: "Only one assistant can be created on a LAN world at a time.",
    lanRule1: "Only the player who created the assistant can control it. Commands from other players are ignored.",
    lanRule2: "Other LAN players do not need to install Cortex.",
    lanRule3: "To other players, the assistant looks like a vanilla Steve or the uploaded skin. Its name is Cortex unless changed in settings.",
    s31Title: "Building from Create schematics (.nbt)",
    blueprintText: "Cortex can build from Create schematics in <code>.nbt</code> format. It can place the blocks in a schematic, including blocks from installed Create add-ons.",
    blueprintMechanisms: "Schematics can be used to assemble moving mechanisms such as gates, elevators, mills, and crushers. The assistant reports its progress in chat.",
    schematicSourceNote: "Ready Create schematics can be found in the community at <a href=\"https://createmod.com/ru/\" target=\"_blank\" rel=\"noopener noreferrer\">CreateMod.com</a>. Before using one, check the schematic format: Cortex needs an <code>.nbt</code> file, plus the required mods and add-ons.",
    s32Title: "Compatibility with Create and add-ons",
    addonsText: "The assistant works with base Create and its add-ons, including Create: Aeronautics. Supported items and blocks are detected from objects registered in the game rather than from a hard-coded list.",
    addonFeature1: "Take add-on items and blocks from chests; Cortex Almighty can also create them from thin air.",
    addonFeature2: "Craft add-on items and blocks with commands beginning “craft…”.",
    addonFeature3: "Use add-on blocks in builds and in .nbt schematics.",
    addonFeature4: "Assemble moving mechanisms from add-on blocks, such as Aeronautics propellers and airships.",
    addonMissingNote: "If a required add-on is not installed, a command using its item or block returns error 403 and names the required add-on.",
    s33Title: "Building Create: Aeronautics airships",
    addonExample: "ADD-ON EXAMPLE",
    airshipText: "For a command such as “build me an airship”, Cortex builds the hull from add-on blocks and glues the blocks together. Cortex AI first lists the required blocks and materials, then takes them from a chest using the Controller or asks its owner for them. Cortex Almighty uses the required blocks immediately.",
    airshipStep1: "Prepare blocks and materials", airshipStep2: "Build the hull", airshipStep3: "Glue the blocks together", airshipStep4: "The player assembles the physics object with the add-on tool",
    physicsNote: "Cortex does not create the physics object or launch the airship. It only builds and glues the hull. The player must turn the construction into a physics object using the Aeronautics tool. The assistant checks that the hull is assembled, but cannot guarantee that it will fly.",
    airshipQuote: "The hull is built and glued. To make it fly, assemble it into a physics object yourself — I don\'t do that.",
    s41Title: "API errors — 1XX",
    s42Title: "Command and resource errors — 2XX",
    s43Title: "Assistant and LAN errors — 3XX",
    s44Title: "Create and schematic errors — 4XX",
    errorIntro: "Cortex displays errors in chat in the format <code>[Cortex] Error 1XX: text</code>, with a clear message in the Minecraft language. Errors should not crash the game or stop the mod: after showing a message, the assistant waits for the next command.",
    legendApi: "API", legendCommands: "Commands & actions", legendNpc: "Assistant & LAN", legendCreate: "Create & schematics",
    causeLabel: "Cause:", fixLabel: "How to fix:",
    e101Name: "API key has not been entered", e101Cause: "There is no API key in Cortex settings, so the assistant cannot authenticate with the service.", e101Fix1: "Open settings using the gear icon in the Minecraft main menu next to Singleplayer.", e101Fix2: "Create a key in GroqCloud or Google AI Studio.", e101Fix3: "Paste the key into the API key field and save the settings.",
    e102Name: "Invalid API key", e102Cause: "The service rejected the key. It may have been copied incorrectly, revoked, or created for a different service.", e102Fix1: "Check that you copied the entire key, without extra spaces at either end.", e102Fix2: "Make sure the key belongs to the provider selected for the model.", e102Fix3: "Create a new key if necessary and replace the old one in Cortex settings.",
    e103Name: "API request limit exceeded", e103Cause: "The provider is temporarily rejecting new requests because a request-rate or usage limit has been reached.", e103Fix1: "Pause and try the command again later.", e103Fix2: "Check usage limits and service status in the provider dashboard.", e103Fix3: "If needed, use another valid key or a model available for that service.",
    e104Name: "Could not connect to the service", e104Cause: "There is no internet connection, or the API service is temporarily unavailable.", e104Fix1: "Check your internet connection.", e104Fix2: "Make sure the service is reachable and the provider is not experiencing an outage.", e104Fix3: "Retry the command after the connection is restored.",
    e105Name: "Model unavailable for this key", e105Cause: "The selected model is not available to the current API key or provider.", e105Fix1: "Open Cortex settings using the gear icon.", e105Fix2: "Choose a model available to the current key and service.", e105Fix3: "If no model list is provided, check the model name and availability in the provider dashboard.",
    e106Name: "Token limit exhausted — 100%", e106Cause: "Usage of the API key has reached 100% of its available limit.", e106Fix1: "Check usage and limits in the provider dashboard.", e106Fix2: "Wait for the limit to reset or use another valid API key.", e106Fix3: "Choose a lighter model in Cortex settings if one is available.",
    e201Name: "Command not understood", e201Cause: "The assistant could not determine which action it should perform.", e201Fix1: "Rephrase the command and start it with <code>!</code>.", e201Fix2: "Name the action, target, and required amount or location clearly.", e201Fix3: "Answer the assistant's follow-up question if it asks for clarification.",
    e202Name: "Controller required for this task", e202Cause: "The command requires a location or boundaries, but the Controller is not in the player's hand.", e202Fix1: "Hold the Controller in your active hand.", e202Fix2: "Right-click the first block to mark the start of the area.", e202Fix3: "Right-click the second block to mark the end of the area.",
    e203Name: "The selection does not contain exactly two points", e203Cause: "Area selection requires exactly two points, but fewer or more points have been marked.", e203Fix1: "Start the area selection again.", e203Fix2: "Right-click a block to mark the first point — the start.", e203Fix3: "Right-click another block to mark the second point — the end. Do not add a third point.",
    e204Name: "Selected area is too large", e204Cause: "The selected area exceeds the configured block-count limit.", e204Fix1: "Reduce the dimensions of the selected area.", e204Fix2: "Split a large build into several smaller tasks.", e204Fix3: "Mark the start and end again with the Controller. The mod description does not specify the exact limit.",
    e205Name: "No suitable tool or item", e205Cause: "The assistant does not have a suitable tool or item required for the task.", e205Fix1: "Check which tool or item the current task requires.", e205Fix2: "Give the assistant the appropriate item or place it in an accessible chest.", e205Fix3: "For Cortex AI attacks, make sure it has a sword or axe in its inventory.",
    e206Name: "Missing materials", e206Cause: "Cortex AI does not have all the resources required for the task. The assistant should list the missing items and their quantities.", e206Fix1: "Read the Cortex message and note the item names and quantities.", e206Fix2: "Put the missing resources in a chest near the assistant.", e206Fix3: "Hold the Controller and Shift + right-click the chest so the assistant can take the items it needs.",
    e207Name: "No chest or crafting table nearby", e207Cause: "A suitable chest or crafting table could not be found nearby for collecting resources or crafting.", e207Fix1: "To provide resources, place a chest with the required items nearby.", e207Fix2: "For crafting, place a crafting table nearby.", e207Fix3: "If there is no crafting table, Cortex AI can craft one itself when the required materials are available.",
    e208Name: "Another task is already running", e208Cause: "The assistant is already busy performing another task.", e208Fix1: "Wait for the current task to finish before sending another command.", e208Fix2: "To stop the current task, send <code>!stop</code>.", e208Fix3: "Send the required command again after the task has stopped or finished.",
    e301Name: "An assistant already exists on the server", e301Cause: "An assistant already exists on the server. LAN rules allow only one assistant per server.", e301Fix1: "Find the assistant that already exists in the world.", e301Fix2: "Use the existing assistant instead of creating another one.", e301Fix3: "If needed, return the current assistant to its egg with Shift + right-click using the Controller.",
    e302Name: "Only the creator can control the assistant", e302Cause: "The command was sent by a player who did not create the assistant.", e302Fix1: "Send commands from the player account that created the assistant.", e302Fix2: "Other LAN players must ask the assistant's owner to control it.",
    e303Name: "Spawn plate is not linked", e303Cause: "The plate has not been linked to the assistant and therefore cannot be used for its respawn.", e303Fix1: "Hold the Spawn plate in your hand.", e303Fix2: "Right-click the required Cortex AI to link the plate.", e303Fix3: "Place the plate in a convenient location and wait for the chat confirmation.",
    e304Name: "Assistant cannot respawn", e304Cause: "The linked Spawn plate is broken or has not been placed in the world.", e304Fix1: "Check that the Spawn plate still exists and is placed in the world.", e304Fix2: "If the plate is broken or missing, craft and place a new one.", e304Fix3: "Link the new Spawn plate to Cortex AI again: hold it and right-click the assistant.",
    e305Name: "Invalid skin file format", e305Cause: "The file is not a PNG or its dimensions are not supported.", e305Fix1: "Prepare the skin as a PNG file.", e305Fix2: "Check that the image dimensions are supported by Minecraft and the mod. The mod description does not specify exact dimensions.", e305Fix3: "Upload the corrected file through Cortex settings in the main menu.",
    e401Name: "Create schematic missing or damaged", e401Cause: "The Create schematic file in <code>.nbt</code> format is missing or damaged.", e401Fix1: "Check that the required .nbt file exists and is accessible in the game.", e401Fix2: "If the file is damaged, create or export the Create schematic again.", e401Fix3: "Retry the command with the corrected schematic.",
    e402Name: "Create mechanism did not start", e402Cause: "The mechanism did not start. Possible causes include missing glue, no rotational input, or an overload.", e402Fix1: "Check the connections and make sure the required parts of the structure are glued together.", e402Fix2: "Check the source and availability of rotational input.", e402Fix3: "Check the mechanism for an overload and resolve it if present.", e402Fix4: "After making changes, test the mechanism again.",
    e403Name: "Required add-on is not installed", e403Cause: "The command uses an item or block from a Create add-on that is not installed. The error message identifies the required add-on.", e403Fix1: "Read the Cortex message and identify the required add-on.", e403Fix2: "Install that add-on in your Minecraft instance and check its compatibility with NeoForge 1.21.1.", e403Fix3: "Restart the game with the add-on installed and retry the command.",
    limitsNote: "Note: the mod description does not specify the numeric block limit for error 204 or the exact PNG skin dimensions for error 305. No unverified values have been added here.",
    footerText: "Community documentation · NeoForge 1.21.1",
    modalClose: "Close",
    modalHint: "Click outside the recipe or press Esc to close",
    zoomRecipe: "Show an enlarged recipe: {name}"
  };

  const recipeModalStrings = {
    en: { close: english.modalClose, hint: english.modalHint, zoom: english.zoomRecipe },
    ru: { close: "Закрыть", hint: "Нажми вне рецепта или Esc, чтобы закрыть", zoom: "Показать увеличенный рецепт: {name}" }
  };

  /* ------------------------------------------------------------------
     Constants and small helpers
     ------------------------------------------------------------------ */
  const TAB_STORAGE_KEY = "cortex-docs:active-tab";
  const DOWNLOAD_URL = "https://github.com/toxicworn/Cortex-Minecraft-mod";
  const MAIL_TO = "dev.skyshield@gmail.com";
  const MAIL_SUBJECT = "Cortex mod: suggestion or issue";
  const MAIL_BODY = "Hello, Cortex mod developer,\r\n\r\nI have a suggestion / issue:";
  const SCROLL_OFFSET = 26;
  const ACCORDION_DURATION = 260;
  const ACCORDION_EASING = "cubic-bezier(0.2, 0.85, 0.25, 1)";

  const motionQuery = typeof window.matchMedia === "function"
    ? window.matchMedia("(prefers-reduced-motion: reduce)")
    : null;

  function prefersReducedMotion() {
    return Boolean(motionQuery && motionQuery.matches);
  }

  const storage = {
    get(key) {
      try { return window.localStorage.getItem(key); } catch (error) { return null; }
    },
    set(key, value) {
      try { window.localStorage.setItem(key, value); } catch (error) { /* storage unavailable */ }
    }
  };

  function decodeHash(value) {
    try { return decodeURIComponent(value); } catch (error) { return value; }
  }

  function currentHashId() {
    return decodeHash(String(window.location.hash || "").replace(/^#/, ""));
  }

  function scrollToTarget(target, smooth) {
    if (!target) return;
    const top = target.getBoundingClientRect().top + window.scrollY - SCROLL_OFFSET;
    window.scrollTo({
      top: Math.max(0, top),
      behavior: smooth && !prefersReducedMotion() ? "smooth" : "auto"
    });
  }

  function currentLanguage() {
    return document.documentElement.lang === "ru" ? "ru" : "en";
  }

  /* ------------------------------------------------------------------
     Language
     ------------------------------------------------------------------ */
  function detectLanguage() {
    const manual = new URLSearchParams(location.search).get("lang");
    if (manual === "ru" || manual === "en") return manual;
    const preferred = navigator.language
      || (navigator.languages && navigator.languages[0])
      || "en";
    return String(preferred).toLowerCase().startsWith("ru") ? "ru" : "en";
  }

  function applyLanguage(language) {
    const lang = language === "ru" ? "ru" : "en";
    document.documentElement.lang = lang;
    document.title = lang === "en" ? "Cortex — Documentation" : "Cortex — Документация";

    /* Keep only the privacy policy in the interface language. */
    document.querySelectorAll("[data-policy]").forEach((block) => {
      if (block.dataset.policy !== lang) block.remove();
    });

    if (lang !== "en") return;

    const missing = new Set();

    document.querySelectorAll("[data-i18n]").forEach((element) => {
      const key = element.dataset.i18n;
      if (Object.prototype.hasOwnProperty.call(english, key)) {
        element.innerHTML = english[key];
      } else {
        missing.add(key);
      }
    });

    /* Optional attribute translations: data-i18n-title, data-i18n-aria, data-i18n-alt */
    const attributeMap = { i18nPlaceholder: "placeholder", i18nTitle: "title", i18nAria: "aria-label", i18nAlt: "alt" };
    Object.keys(attributeMap).forEach((datasetKey) => {
      document.querySelectorAll(`[data-i18n-${datasetKey.slice(4).toLowerCase()}]`).forEach((element) => {
        const key = element.dataset[datasetKey];
        if (Object.prototype.hasOwnProperty.call(english, key)) {
          element.setAttribute(attributeMap[datasetKey], english[key]);
        } else {
          missing.add(key);
        }
      });
    });

    translateCommands();

    if (missing.size) {
      console.warn("[Cortex docs] Missing English strings for keys:", Array.from(missing).join(", "));
    }
  }

  /* Command examples in <code> are swapped to their English form. */
  const englishCommands = {
    "!откат": "!undo",
    "!надень броню": "!equip armor",
    "!подтверди": "!confirm",
    "!свиток": "!scroll",
    "!построй дом": "!build house", "!построй мост через реку": "!build a bridge across the river",
    "!вырой яму 7×7": "!dig a 7×7 pit", "!добудь 10 дуба": "!gather 10 oak", "!принеси мне меч": "!bring me a sword",
    "!поставь факелы": "!place torches", "!копать вниз": "!dig down", "!следуй за мной": "!follow me",
    "!защищай": "!defend", "!атакуй зомби": "!attack zombie", "!возьми в руку меч": "!hold a sword",
    "!скрафти шестерню Create": "!craft a Create cogwheel", "!скрафти себе верстак": "!craft yourself a crafting table",
    "!сходи в шахту накопай 32 редстоун-пыли": "!go to the mine and get 32 redstone dust",
    "!собери мне дирижабль": "!build me an airship",
    "построй": "build", "выкопай": "dig", "принеси": "bring", "добудь": "gather", "следуй": "follow",
    "защищай": "defend", "атакуй": "attack", "скрафти": "craft", "сходи в шахту": "go to the mine", "собери": "assemble",
    "!стоп": "!stop", "!отмени": "!cancel", "!продолжай": "!continue"
  };

  function translateCommands() {
    document.querySelectorAll("code").forEach((code) => {
      const value = englishCommands[code.textContent.trim()];
      if (value) code.textContent = value;
    });
    /* The "same command in English" row would repeat the first one. */
    const duplicate = document.querySelector('[data-i18n="cmdBuildEn"]');
    if (duplicate) duplicate.closest(".command-row").hidden = true;
    const meta = document.querySelector('meta[name="description"]');
    if (meta) meta.content = "Official documentation of the Cortex mod for Minecraft NeoForge 1.21.1.";
  }

  /* Warns about Russian text left in the English interface. */
  function reportUntranslated() {
    if (currentLanguage() !== "en" || !document.body || typeof document.createTreeWalker !== "function") return;

    const cyrillic = /[\u0400-\u04FF]/;
    const found = new Set();
    const walker = document.createTreeWalker(document.body, NodeFilter.SHOW_TEXT);
    let node = walker.nextNode();

    while (node) {
      const parent = node.parentElement;
      if (parent && !parent.closest("script, style, noscript") && cyrillic.test(node.nodeValue || "")) {
        const key = parent.dataset && parent.dataset.i18n ? `[data-i18n="${parent.dataset.i18n}"]` : "";
        const text = node.nodeValue.replace(/\s+/g, " ").trim().slice(0, 70);
        found.add(`${parent.tagName.toLowerCase()}${parent.className ? "." + String(parent.className).trim().split(/\s+/).join(".") : ""}${key}: "${text}"`);
      }
      node = walker.nextNode();
    }

    if (found.size) {
      console.warn(`[Cortex docs] Russian text found in English mode:\n${Array.from(found).join("\n")}`);
    }
  }

  /* ------------------------------------------------------------------
     Table of contents
     ------------------------------------------------------------------ */
  function buildTableOfContents() {
    const container = document.getElementById("toc-groups");
    if (!container) return;

    container.replaceChildren();

    document.querySelectorAll(".chapter").forEach((chapter, index) => {
      const chapterTitle = chapter.querySelector(".chapter-title");
      if (!chapter.id || !chapterTitle) return;

      const group = document.createElement("section");
      group.className = "toc-group";

      const title = document.createElement("a");
      title.className = "toc-chapter-link";
      title.href = `#${chapter.id}`;
      title.innerHTML = `<span class="toc-chapter-number">${String(index + 1).padStart(2, "0")}</span><span></span>`;
      title.lastElementChild.textContent = chapterTitle.textContent.replace(/\s+/g, " ").trim();
      group.appendChild(title);

      const subLinks = document.createElement("div");
      subLinks.className = "toc-sub-links";

      chapter.querySelectorAll(".subsection").forEach((section) => {
        const heading = section.querySelector(".subsection-title");
        if (!section.id || !heading) return;
        const link = document.createElement("a");
        link.href = `#${section.id}`;
        link.textContent = heading.textContent.replace(/\s+/g, " ").trim();
        subLinks.appendChild(link);
      });

      if (subLinks.childElementCount) group.appendChild(subLinks);
      container.appendChild(group);
    });
  }

  function setupTableOfContents() {
    const container = document.getElementById("toc-groups");
    if (!container) return;

    const links = new Map();
    container.querySelectorAll('a[href^="#"]').forEach((link) => {
      const id = decodeHash(link.getAttribute("href").slice(1));
      const section = id ? document.getElementById(id) : null;
      if (section && !links.has(section)) links.set(section, link);
    });
    if (!links.size) return;

    const sections = Array.from(links.keys());
    let activeSection = null;
    let ticking = false;

    function setActive(section) {
      if (!section || section === activeSection) return;
      activeSection = section;

      links.forEach((link, key) => {
        const isActive = key === section;
        link.classList.toggle("is-active", isActive);
        if (isActive) link.setAttribute("aria-current", "location");
        else link.removeAttribute("aria-current");
      });

      container.querySelectorAll(".toc-group.is-active").forEach((group) => group.classList.remove("is-active"));
      const activeLink = links.get(section);
      const group = activeLink && activeLink.closest(".toc-group");
      if (group) group.classList.add("is-active");
    }

    function update() {
      ticking = false;

      const visible = sections.filter((section) => !section.closest("[hidden]"));
      if (!visible.length) return;

      const threshold = Math.min(window.innerHeight * 0.3, 180);
      let current = visible[0];

      for (const section of visible) {
        if (section.getBoundingClientRect().top <= threshold) current = section;
        else break;
      }

      const atBottom = window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 2;
      if (atBottom) current = visible[visible.length - 1];

      setActive(current);
    }

    function requestUpdate() {
      if (ticking) return;
      ticking = true;
      window.requestAnimationFrame(update);
    }

    container.addEventListener("click", (event) => {
      if (!(event.target instanceof Element)) return;
      const link = event.target.closest('a[href^="#"]');
      if (!link || !container.contains(link)) return;

      const id = decodeHash(link.getAttribute("href").slice(1));
      const target = id ? document.getElementById(id) : null;
      if (!target) return;

      event.preventDefault();
      scrollToTarget(target, true);
      window.history.replaceState(null, "", `#${id}`);
    });

    window.addEventListener("scroll", requestUpdate, { passive: true });
    window.addEventListener("resize", requestUpdate);
    window.addEventListener("docs-layout",requestUpdate);
    requestUpdate();
  }

  /* ------------------------------------------------------------------
     Tabs (floating bottom navigation)
     ------------------------------------------------------------------ */
  function setupTabs() {
    const tabbar = document.querySelector(".tabbar");
    const buttons = Array.from(document.querySelectorAll(".tab-button"));
    const panels = Array.from(document.querySelectorAll(".tab-panel"));
    if (!buttons.length || !panels.length) return null;

    const tabNames = buttons.map((button) => button.dataset.tab).filter(Boolean);
    let current = null;
    if ("scrollRestoration" in history) history.scrollRestoration="manual";

    function activate(tabName, options) {
      const settings = options || {};
      const name = tabNames.includes(tabName) ? tabName : tabNames[0];
      current = name;

      buttons.forEach((button, index) => {
        const active = button.dataset.tab === name;
        button.classList.toggle("active", active);
        button.setAttribute("aria-selected", String(active));
        button.tabIndex = active ? 0 : -1;
        if (active) {
          if (tabbar) tabbar.style.setProperty("--active-tab", String(index));
          if (settings.focus) button.focus({preventScroll:true});
        }
      });

      panels.forEach((panel) => {
        const active = panel.dataset.panel === name;
        panel.hidden = !active;
        panel.classList.toggle("active", active);
      });

      if (settings.store !== false) storage.set(TAB_STORAGE_KEY, name);
      if (settings.updateHash) window.history.replaceState(null, "", `#${name}`);
      if (settings.scroll) {
        window.scrollTo({ top: 0, behavior: "instant" });
      }

      window.dispatchEvent(new Event("docs-layout"));
      return name;
    }

    buttons.forEach((button, index) => {
      button.addEventListener("click", () => {
        activate(button.dataset.tab, { scroll: true, updateHash: true });
      });

      button.addEventListener("keydown", (event) => {
        let nextIndex = null;
        if (event.key === "ArrowRight") nextIndex = (index + 1) % buttons.length;
        else if (event.key === "ArrowLeft") nextIndex = (index - 1 + buttons.length) % buttons.length;
        else if (event.key === "Home") nextIndex = 0;
        else if (event.key === "End") nextIndex = buttons.length - 1;
        if (nextIndex === null) return;

        event.preventDefault();
        activate(buttons[nextIndex].dataset.tab, { focus: true, updateHash:true, scroll:true });
      });
    });

    function resolveInitial() {
      const hashId = currentHashId();
      if (tabNames.includes(hashId)) return { name: hashId, anchor: null };

      const anchor = hashId ? document.getElementById(hashId) : null;
      if (anchor) {
        const panel = anchor.closest(".tab-panel");
        if (panel && tabNames.includes(panel.dataset.panel)) return { name: panel.dataset.panel, anchor };
      }

      const stored = storage.get(TAB_STORAGE_KEY);
      if (tabNames.includes(stored)) return { name: stored, anchor: null };

      const preset = buttons.find((button) => button.classList.contains("active"));
      return { name: preset ? preset.dataset.tab : tabNames[0], anchor: null };
    }

    const initial = resolveInitial();
    function route({name,anchor}) {
      activate(name,{store:false,scroll:!anchor});
      if(anchor){
        if(anchor.closest("[hidden]") && query.value){
          query.value="";
          query.dispatchEvent(new Event("input"));
        }
        scrollToTarget(anchor,false);
      }
    }
    route(initial);
    window.addEventListener("hashchange",()=>route(resolveInitial()));

    return { activate, current: () => current };
  }

  /* ------------------------------------------------------------------
     Error cards (independent, animated)
     ------------------------------------------------------------------ */
  function runAnimation(element, keyframes, options, done) {
    if (typeof element.animate !== "function" || prefersReducedMotion()) {
      done();
      return null;
    }
    const animation = element.animate(keyframes, Object.assign({ fill: "both" }, options));
    animation.onfinish = () => {
      animation.cancel();
      done();
    };
    animation.oncancel = () => {};
    return animation;
  }

  function setupErrorCards() {
    const cards = Array.from(document.querySelectorAll(".error-card"));
    if (!cards.length) return;

    cards.forEach((card) => {
      const summary = card.querySelector("summary");
      const body = card.querySelector(".error-body") || (summary ? summary.nextElementSibling : null);
      if (!summary || !body) return;

      /* Cards must open independently, so native exclusive grouping is disabled. */
      card.removeAttribute("name");

      let busy = false;

      function clearStyles() {
        body.style.overflow = "";
        body.style.willChange = "";
      }

      function expand() {
        card.open = true;
        const paddingBottom = window.getComputedStyle(body).paddingBottom;
        const height = body.scrollHeight;
        body.style.overflow = "hidden";
        busy = true;
        runAnimation(
          body,
          [
            { height: "0px", paddingBottom: "0px", opacity: 0 },
            { height: `${height}px`, paddingBottom, opacity: 1 }
          ],
          { duration: ACCORDION_DURATION, easing: ACCORDION_EASING },
          () => { clearStyles(); busy = false; }
        );
      }

      function collapse() {
        const paddingBottom = window.getComputedStyle(body).paddingBottom;
        const height = body.scrollHeight;
        body.style.overflow = "hidden";
        busy = true;
        runAnimation(
          body,
          [
            { height: `${height}px`, paddingBottom, opacity: 1 },
            { height: "0px", paddingBottom: "0px", opacity: 0 }
          ],
          { duration: ACCORDION_DURATION, easing: ACCORDION_EASING },
          () => { card.open = false; clearStyles(); busy = false; }
        );
      }

      summary.addEventListener("click", (event) => {
        event.preventDefault();
        if (busy) return;
        if (card.open) collapse();
        else expand();
      });
    });
  }

  /* ------------------------------------------------------------------
     Crafting recipes: enlarged preview
     ------------------------------------------------------------------ */
  function setupRecipePreview() {
    const cards = Array.from(document.querySelectorAll(".recipe-card"));
    if (!cards.length || !document.body) return;

    const previewable = cards.filter((card) => card.querySelector(".crafting-area"));
    if (!previewable.length) return;

    let modal = null;
    let lastTrigger = null;

    function strings() {
      return recipeModalStrings[currentLanguage()];
    }

    function labelCards() {
      const text = strings();
      previewable.forEach((card) => {
        const title = card.querySelector(".recipe-info h4");
        const name = title ? title.textContent.replace(/\s+/g, " ").trim() : "";
        card.dataset.previewable = "true";
        if (!card.hasAttribute("tabindex")) card.tabIndex = 0;
        if (!card.hasAttribute("role")) card.setAttribute("role", "button");
        card.setAttribute("aria-haspopup", "dialog");
        card.setAttribute("aria-label", text.zoom.replace("{name}", name));
      });
    }

    function ensureModal() {
      if (modal) return modal;

      modal = document.createElement("div");
      modal.className = "recipe-modal";
      modal.hidden = true;
      modal.setAttribute("role", "dialog");
      modal.setAttribute("aria-modal", "true");

      const backdrop = document.createElement("div");
      backdrop.className = "recipe-modal-backdrop";

      const dialog = document.createElement("div");
      dialog.className = "recipe-modal-dialog";
      dialog.setAttribute("role", "document");

      const close = document.createElement("button");
      close.type = "button";
      close.className = "recipe-modal-close";
      close.textContent = "×";

      const body = document.createElement("div");
      body.className = "recipe-modal-body";

      const caption = document.createElement("p");
      caption.className = "recipe-modal-caption";

      const hint = document.createElement("p");
      hint.className = "recipe-modal-hint";

      dialog.append(close, body, caption, hint);
      modal.append(backdrop, dialog);
      document.body.appendChild(modal);

      modal.addEventListener("click", (event) => {
        if (event.target === modal || event.target === backdrop || event.target === close) closeModal();
      });

      document.addEventListener("keydown", (event) => {
        if (!modal || modal.hidden) return;
        if (event.key === "Escape") {
          event.preventDefault();
          closeModal();
          return;
        }
        if (event.key === "Tab") {
          const focusable = Array.from(dialog.querySelectorAll('button, [href], [tabindex]:not([tabindex="-1"])'));
          if (!focusable.length) {
            event.preventDefault();
            return;
          }
          const first = focusable[0];
          const last = focusable[focusable.length - 1];
          if (event.shiftKey && document.activeElement === first) {
            event.preventDefault();
            last.focus();
          } else if (!event.shiftKey && document.activeElement === last) {
            event.preventDefault();
            first.focus();
          }
        }
      });

      return modal;
    }

    function openModal(card) {
      const area = card.querySelector(".crafting-area");
      if (!area) return;

      ensureModal();
      const text = strings();
      const title = card.querySelector(".recipe-info h4");
      const body = modal.querySelector(".recipe-modal-body");
      const close = modal.querySelector(".recipe-modal-close");

      const clone = area.cloneNode(true);
      clone.removeAttribute("id");
      clone.querySelectorAll("[id]").forEach((node) => node.removeAttribute("id"));
      body.replaceChildren(clone);

      modal.querySelector(".recipe-modal-caption").textContent = title
        ? title.textContent.replace(/\s+/g, " ").trim()
        : "";
      modal.querySelector(".recipe-modal-hint").textContent = text.hint;
      close.setAttribute("aria-label", text.close);

      modal.hidden = false;
      document.body.style.overflow = "hidden";
      lastTrigger = card;
      document.querySelector(".site-shell").inert=true;
      close.focus({preventScroll:true});
    }

    function closeModal() {
      if (!modal || modal.hidden) return;
      modal.hidden = true;
      document.querySelector(".site-shell").inert=false;
      document.body.style.overflow = "";
      if (lastTrigger && typeof lastTrigger.focus === "function") lastTrigger.focus({preventScroll:true});
      lastTrigger = null;
    }

    document.addEventListener("click", (event) => {
      if (!(event.target instanceof Element) || (modal && !modal.hidden)) return;
      const card = event.target.closest(".recipe-card[data-previewable]");
      if (!card || event.target.closest("a, button")) return;
      openModal(card);
    });

    document.addEventListener("keydown", (event) => {
      if (event.key !== "Enter" && event.key !== " ") return;
      if (!(event.target instanceof Element) || (modal && !modal.hidden)) return;
      const card = event.target.closest(".recipe-card[data-previewable]");
      if (!card || event.target !== card) return;
      event.preventDefault();
      openModal(card);
    });

    labelCards();
  }

  /* ------------------------------------------------------------------
     External links
     ------------------------------------------------------------------ */
  function setupLinks() {
    const mailHref = `mailto:${MAIL_TO}?subject=${encodeURIComponent(MAIL_SUBJECT)}&body=${encodeURIComponent(MAIL_BODY)}`;

    document.querySelectorAll('[data-i18n="issueLink"]').forEach((link) => {
      if (link.tagName !== "A") return;
      link.setAttribute("href", mailHref);
      link.removeAttribute("target");
      link.removeAttribute("rel");
    });

    document.querySelectorAll("[data-cortex-download]").forEach((link) => {
      if (link.tagName !== "A") return;
      link.setAttribute("href", DOWNLOAD_URL);
      link.setAttribute("target", "_blank");
    });

    document.querySelectorAll('a[target="_blank"]').forEach((link) => {
      const rel = (link.getAttribute("rel") || "").split(/\s+/).filter(Boolean);
      if (!rel.includes("noopener")) rel.push("noopener");
      if (!rel.includes("noreferrer")) rel.push("noreferrer");
      link.setAttribute("rel", rel.join(" "));
    });
  }

  /* ------------------------------------------------------------------
     Init
     ------------------------------------------------------------------ */
  const ru = {
    copied:"Скопировано", copy:"Скопировать", failed:"Не удалось скопировать. Текст выделен.",
    hits:"Найдено разделов", empty:"Ничего не найдено. Попробуй другую команду или код."
  };
  const msg = key => (currentLanguage()==="en" ? english : ru)[key];
  const query = document.getElementById("query");
  const guide = document.getElementById("panel-guide");
  const all = (root, selector) => Array.from(root.querySelectorAll(selector));
  const units = ".subsection-title,.error-card,.command-row,.control-commands>span,.command-pills>code,.mini-note,.controller-action,#guide-2-1 .content-card>p,.chapter-title";
  const normalize = s => s.toLowerCase().replace(/ё/g,"е").replace(/\s+/g," ").trim();
  const index = new WeakMap();

  // Capture both languages before the localized HTML replaces inline elements.
  function indexGuide(){
    for(const node of all(guide,units+",.subsection")){
      const clone=node.cloneNode(true);
      for(const el of [clone,...all(clone,"[data-i18n]")]){
        if(Object.prototype.hasOwnProperty.call(english,el.dataset.i18n)) el.innerHTML=english[el.dataset.i18n];
      }
      for(const el of [clone,...all(clone,"code")]){
        if(el.matches("code") && Object.prototype.hasOwnProperty.call(englishCommands,el.textContent.trim()))
          el.textContent=englishCommands[el.textContent.trim()];
      }
      index.set(node,normalize(node.textContent+" "+clone.textContent));
    }
  }

  function setupSearch(){
    const clear=document.getElementById("clear");
    const result=guide.querySelector(".matches");
    const toc=guide.querySelector(".toc-card");
    const chapters=all(guide,".chapter").map((chapter,i)=>({
      chapter, title:chapter.querySelector(".chapter-title"),
      group:toc.querySelectorAll(".toc-group")[i],
      sections:all(chapter,".subsection").map(section=>({
        section,title:section.querySelector(".subsection-title"),
        link:toc.querySelector('a[href="#'+section.id+'"]'),
        items:all(section,units).filter(n=>!n.matches(".subsection-title")&&!n.hidden),
        groups:all(section,".command-examples,.two-note-grid,.control-commands,.command-pills")
      }))
    }));
    const saved=new Map();
    function filter(){
      const words=normalize(query.value).split(" ").filter(Boolean);
      const active=words.length>0;
      const exact=words.length===1 && /^[1-4]\d{2}$/.test(words[0]);
      const matches=(...nodes)=> {
        const text=nodes.map(n=>index.get(n)||"").join(" ");
        return words.every(w=>text.includes(w));
      };
      clear.hidden=!query.value;
      let total=0;
      for(const {chapter,title,group,sections} of chapters){
        let count=0;
        for(const row of sections){
          const {section,items,link}=row;
          const whole=!active||matches(title,row.title);
          let found=!exact&&(whole||(!items.length&&matches(title,section)));
          for(const item of items){
            const show=exact ? item.querySelector(".error-code")?.textContent===words[0] : whole||matches(title,row.title,item);
            item.hidden=!show;
            if(show)found=true;
            if(item.matches("details")){
              if(active&&!saved.has(item))saved.set(item,item.open);
              if(saved.has(item)){
                const summary=normalize(item.querySelector("summary").textContent);
                item.open=saved.get(item)||(active&&show&&!whole&&words.some(w=>!summary.includes(w)));
              }
            }
          }
          for(const g of row.groups)g.hidden=!Array.from(g.children).some(n=>!n.hidden);
          section.hidden=link.hidden=!found;
          if(found)count++;
        }
        chapter.hidden=group.hidden=!count;
        total+=count;
      }
      if(!active)saved.clear();
      toc.hidden=!total;
      guide.querySelector(".guide-about").hidden=active;
      guide.querySelector(".error-intro").hidden=active;
      guide.querySelector(".source-limit-note").hidden=active;
      result.textContent=!active?"":total?msg("hits")+" · "+total:msg("empty");
      window.dispatchEvent(new Event("docs-layout"));
    }
    function reset(){
      query.value="";
      filter();
      query.focus({preventScroll:true});
    }
    clear.addEventListener("click",reset);
    query.addEventListener("input",filter);
    query.addEventListener("keydown",event=>{
      if(event.key==="Escape"){event.preventDefault();reset();}
      if(event.key==="Enter"){
        const first=guide.querySelector(".subsection:not([hidden])");
        if(first){query.blur();scrollToTarget(first,true);}
      }
    });
    if(query.value)filter();
  }

  function setupCopy(){
    const toast=document.querySelector(".notice");
    let timer;
    function announce(key){
      clearTimeout(timer);
      toast.textContent=msg(key);
      toast.classList.add("show");
      timer=setTimeout(()=>{toast.classList.remove("show");toast.textContent="";},2000);
    }
    async function copy(el){
      const value=el.textContent.trim();
      try{
        await navigator.clipboard.writeText(value);
        announce("copied");
      }catch{
        const selection=window.getSelection();
        const range=document.createRange();
        range.selectNodeContents(el);
        selection.removeAllRanges();
        selection.addRange(range);
        let done=false;
        try{done=document.execCommand("copy");}catch{}
        if(done)selection.removeAllRanges();
        announce(done?"copied":"failed");
      }
    }
    for(const el of all(document,"code")){
      const text=el.textContent.trim();
      if(!text.startsWith("!")&&text!==".minecraft/mods")continue;
      el.dataset.copy="";
      el.setAttribute("role","button");
      el.setAttribute("aria-label",msg("copy")+" "+text);
      el.title=msg("copy");
      el.tabIndex=0;
      el.addEventListener("click",event=>{event.stopPropagation();copy(el);});
      el.addEventListener("keydown",event=>{
        if(event.key==="Enter"||event.key===" "){
          event.preventDefault();
          event.stopPropagation();
          if(!event.repeat)copy(el);
        }
      });
    }
  }

  function setupReading(){
    const line=document.querySelector(".read-line");
    const up=document.querySelector(".up");
    let frame=0;
    function paint(){
      frame=0;
      const max=document.documentElement.scrollHeight-window.innerHeight;
      const fraction=max>0?Math.min(1,Math.max(0,scrollY/max)):0;
      line.style.transform="scaleX("+fraction+")";
      const show=scrollY>Math.min(320,innerHeight*.45);
      up.classList.toggle("visible",show);
      if(up.inert===show)up.inert=!show;
    }
    function update(){if(!frame)frame=requestAnimationFrame(paint);}
    function top(event){
      event.preventDefault();
      const tab=document.querySelector(".tab-button.active").dataset.tab;
      history.replaceState(null,"","#"+tab);
      document.querySelector(".brand").focus({preventScroll:true});
      window.scrollTo({top:0,behavior:prefersReducedMotion()?"instant":"smooth"});
    }
    up.addEventListener("click",top);
    document.querySelector(".brand").addEventListener("click",top);
    for(const type of ["scroll","resize","docs-layout","pageshow"])window.addEventListener(type,update,{passive:true});
    if("ResizeObserver" in window)new ResizeObserver(update).observe(document.body);
    else document.addEventListener("toggle",update,true);
    update();
  }

  function init() {
    indexGuide();
    applyLanguage(detectLanguage());
    const toggle = document.querySelector(".switch-lang");
    const next = currentLanguage() === "en" ? "ru" : "en";
    toggle.lang = next;
    toggle.textContent = next.toUpperCase();
    toggle.setAttribute("aria-label", next === "ru" ? "Русский" : "English");
    toggle.onclick = () => {
      const url = new URL(location.href);
      url.searchParams.set("lang", next);
      location.assign(url.href);
    };
    buildTableOfContents();
    setupTabs();
    setupTableOfContents();
    setupErrorCards();
    setupRecipePreview();
    setupLinks();
    setupReading();
    setupSearch();
    setupCopy();
    reportUntranslated();
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", init);
  } else {
    init();
  }
})();
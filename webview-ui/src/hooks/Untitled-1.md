# File Tree: pixel-agents

**Generated:** 3/30/2026, 4:20:03 PM
**Root Path:** `c:\Users\GajjelaSaiCharan\Desktop\huly-api\pixel-agents`

```
├── 📁 .github
│   ├── 📁 ISSUE_TEMPLATE
│   │   ├── ⚙️ bug_report.yml
│   │   ├── ⚙️ config.yml
│   │   └── ⚙️ feature_request.yml
│   ├── 📁 workflows
│   │   ├── ⚙️ ci.yml
│   │   ├── ⚙️ pr-title.yml
│   │   ├── ⚙️ publish-extension.yml
│   │   └── ⚙️ update-badges.yml
│   ├── ⚙️ FUNDING.yml
│   ├── ⚙️ dependabot.yml
│   └── 📝 pull_request_template.md
├── 📁 .husky
│   ├── 📁 _
│   │   ├── ⚙️ .gitignore
│   │   ├── 📄 applypatch-msg
│   │   ├── 📄 commit-msg
│   │   ├── 📄 h
│   │   ├── 📄 husky.sh
│   │   ├── 📄 post-applypatch
│   │   ├── 📄 post-checkout
│   │   ├── 📄 post-commit
│   │   ├── 📄 post-merge
│   │   ├── 📄 post-rewrite
│   │   ├── 📄 pre-applypatch
│   │   ├── 📄 pre-auto-gc
│   │   ├── 📄 pre-commit
│   │   ├── 📄 pre-merge-commit
│   │   ├── 📄 pre-push
│   │   ├── 📄 pre-rebase
│   │   └── 📄 prepare-commit-msg
│   ├── 📄 pre-commit
│   └── 📄 pre-push
├── 📁 docs
│   └── 📝 external-assets.md
├── 📁 e2e
│   ├── 📁 fixtures
│   │   ├── 📄 mock-claude
│   │   └── 📄 mock-claude.cmd
│   ├── 📁 helpers
│   │   ├── 📄 launch.ts
│   │   └── 📄 webview.ts
│   ├── 📁 tests
│   │   └── 📄 agent-spawn.spec.ts
│   ├── 📄 global-setup.ts
│   ├── 📄 playwright.config.ts
│   └── ⚙️ tsconfig.json
├── 📁 eslint-rules
│   └── 📄 pixel-agents-rules.mjs
├── 📁 scripts
│   ├── 🌐 asset-manager.html
│   ├── 🌐 jsonl-viewer.html
│   └── 🌐 wall-tile-editor.html
├── 📁 shared
│   └── 📁 assets
│       ├── 📄 build.ts
│       ├── 📄 constants.ts
│       ├── 📄 loader.ts
│       ├── 📄 manifestUtils.ts
│       ├── 📄 pngDecoder.ts
│       └── 📄 types.ts
├── 📁 src
│   ├── 📄 PixelAgentsViewProvider.ts
│   ├── 📄 agentManager.ts
│   ├── 📄 assetLoader.ts
│   ├── 📄 configPersistence.ts
│   ├── 📄 constants.ts
│   ├── 📄 extension.ts
│   ├── 📄 fileWatcher.ts
│   ├── 📄 hulyClient.ts
│   ├── 📄 layoutPersistence.ts
│   ├── 📄 timerManager.ts
│   ├── 📄 transcriptParser.ts
│   └── 📄 types.ts
├── 📁 webview-ui
│   ├── 📁 public
│   │   ├── 📁 assets
│   │   │   ├── 📁 characters
│   │   │   │   ├── 🖼️ char_0.png
│   │   │   │   ├── 🖼️ char_1.png
│   │   │   │   ├── 🖼️ char_2.png
│   │   │   │   ├── 🖼️ char_3.png
│   │   │   │   ├── 🖼️ char_4.png
│   │   │   │   └── 🖼️ char_5.png
│   │   │   ├── 📁 floors
│   │   │   │   ├── 🖼️ floor_0.png
│   │   │   │   ├── 🖼️ floor_1.png
│   │   │   │   ├── 🖼️ floor_2.png
│   │   │   │   ├── 🖼️ floor_3.png
│   │   │   │   ├── 🖼️ floor_4.png
│   │   │   │   ├── 🖼️ floor_5.png
│   │   │   │   ├── 🖼️ floor_6.png
│   │   │   │   ├── 🖼️ floor_7.png
│   │   │   │   └── 🖼️ floor_8.png
│   │   │   ├── 📁 furniture
│   │   │   │   ├── 📁 BOOKSHELF
│   │   │   │   │   ├── 🖼️ BOOKSHELF.png
│   │   │   │   │   └── ⚙️ manifest.json
│   │   │   │   ├── 📁 CACTUS
│   │   │   │   │   ├── 🖼️ CACTUS.png
│   │   │   │   │   └── ⚙️ manifest.json
│   │   │   │   ├── 📁 CLOCK
│   │   │   │   │   ├── 🖼️ CLOCK.png
│   │   │   │   │   └── ⚙️ manifest.json
│   │   │   │   ├── 📁 COFFEE
│   │   │   │   │   ├── 🖼️ COFFEE.png
│   │   │   │   │   └── ⚙️ manifest.json
│   │   │   │   ├── 📁 COFFEE_TABLE
│   │   │   │   │   ├── 🖼️ COFFEE_TABLE.png
│   │   │   │   │   └── ⚙️ manifest.json
│   │   │   │   ├── 📁 CUSHIONED_BENCH
│   │   │   │   │   ├── 🖼️ CUSHIONED_BENCH.png
│   │   │   │   │   └── ⚙️ manifest.json
│   │   │   │   ├── 📁 CUSHIONED_CHAIR
│   │   │   │   │   ├── 🖼️ CUSHIONED_CHAIR_BACK.png
│   │   │   │   │   ├── 🖼️ CUSHIONED_CHAIR_FRONT.png
│   │   │   │   │   ├── 🖼️ CUSHIONED_CHAIR_SIDE.png
│   │   │   │   │   └── ⚙️ manifest.json
│   │   │   │   ├── 📁 DESK
│   │   │   │   │   ├── 🖼️ DESK_FRONT.png
│   │   │   │   │   ├── 🖼️ DESK_SIDE.png
│   │   │   │   │   └── ⚙️ manifest.json
│   │   │   │   ├── 📁 DOUBLE_BOOKSHELF
│   │   │   │   │   ├── 🖼️ DOUBLE_BOOKSHELF.png
│   │   │   │   │   └── ⚙️ manifest.json
│   │   │   │   ├── 📁 HANGING_PLANT
│   │   │   │   │   ├── 🖼️ HANGING_PLANT.png
│   │   │   │   │   └── ⚙️ manifest.json
│   │   │   │   ├── 📁 LARGE_PAINTING
│   │   │   │   │   ├── 🖼️ LARGE_PAINTING.png
│   │   │   │   │   └── ⚙️ manifest.json
│   │   │   │   ├── 📁 LARGE_PLANT
│   │   │   │   │   ├── 🖼️ LARGE_PLANT.png
│   │   │   │   │   └── ⚙️ manifest.json
│   │   │   │   ├── 📁 PC
│   │   │   │   │   ├── 🖼️ PC_BACK.png
│   │   │   │   │   ├── 🖼️ PC_FRONT_OFF.png
│   │   │   │   │   ├── 🖼️ PC_FRONT_ON_1.png
│   │   │   │   │   ├── 🖼️ PC_FRONT_ON_2.png
│   │   │   │   │   ├── 🖼️ PC_FRONT_ON_3.png
│   │   │   │   │   ├── 🖼️ PC_SIDE.png
│   │   │   │   │   └── ⚙️ manifest.json
│   │   │   │   ├── 📁 PLANT
│   │   │   │   │   ├── 🖼️ PLANT.png
│   │   │   │   │   └── ⚙️ manifest.json
│   │   │   │   ├── 📁 PLANT_2
│   │   │   │   │   ├── 🖼️ PLANT_2.png
│   │   │   │   │   └── ⚙️ manifest.json
│   │   │   │   ├── 📁 POT
│   │   │   │   │   ├── 🖼️ POT.png
│   │   │   │   │   └── ⚙️ manifest.json
│   │   │   │   ├── 📁 SMALL_PAINTING
│   │   │   │   │   ├── 🖼️ SMALL_PAINTING.png
│   │   │   │   │   └── ⚙️ manifest.json
│   │   │   │   ├── 📁 SMALL_PAINTING_2
│   │   │   │   │   ├── 🖼️ SMALL_PAINTING_2.png
│   │   │   │   │   └── ⚙️ manifest.json
│   │   │   │   ├── 📁 SMALL_TABLE
│   │   │   │   │   ├── 🖼️ SMALL_TABLE_FRONT.png
│   │   │   │   │   ├── 🖼️ SMALL_TABLE_SIDE.png
│   │   │   │   │   └── ⚙️ manifest.json
│   │   │   │   ├── 📁 SOFA
│   │   │   │   │   ├── 🖼️ SOFA_BACK.png
│   │   │   │   │   ├── 🖼️ SOFA_FRONT.png
│   │   │   │   │   ├── 🖼️ SOFA_SIDE.png
│   │   │   │   │   └── ⚙️ manifest.json
│   │   │   │   ├── 📁 TABLE_FRONT
│   │   │   │   │   ├── 🖼️ TABLE_FRONT.png
│   │   │   │   │   └── ⚙️ manifest.json
│   │   │   │   ├── 📁 WHITEBOARD
│   │   │   │   │   ├── 🖼️ WHITEBOARD.png
│   │   │   │   │   └── ⚙️ manifest.json
│   │   │   │   ├── 📁 WOODEN_BENCH
│   │   │   │   │   ├── 🖼️ WOODEN_BENCH.png
│   │   │   │   │   └── ⚙️ manifest.json
│   │   │   │   └── 📁 WOODEN_CHAIR
│   │   │   │       ├── 🖼️ WOODEN_CHAIR_BACK.png
│   │   │   │       ├── 🖼️ WOODEN_CHAIR_FRONT.png
│   │   │   │       ├── 🖼️ WOODEN_CHAIR_SIDE.png
│   │   │   │       └── ⚙️ manifest.json
│   │   │   ├── 📁 walls
│   │   │   │   └── 🖼️ wall_0.png
│   │   │   └── ⚙️ default-layout-1.json
│   │   ├── 📁 fonts
│   │   │   └── 📄 FSPixelSansUnicode-Regular.ttf
│   │   ├── 🖼️ Screenshot.jpg
│   │   ├── 🖼️ Screenshot_v1.1.jpg
│   │   ├── 🖼️ banner.png
│   │   └── 🖼️ characters.png
│   ├── 📁 src
│   │   ├── 📁 components
│   │   │   ├── 📄 AgentLabels.tsx
│   │   │   ├── 📄 BottomToolbar.tsx
│   │   │   ├── 📄 ChangelogModal.tsx
│   │   │   ├── 📄 DebugView.tsx
│   │   │   ├── 📄 SettingsModal.tsx
│   │   │   ├── 📄 VersionIndicator.tsx
│   │   │   └── 📄 ZoomControls.tsx
│   │   ├── 📁 hooks
│   │   │   ├── 📄 useEditorActions.ts
│   │   │   ├── 📄 useEditorKeyboard.ts
│   │   │   └── 📄 useExtensionMessages.ts
│   │   ├── 📁 office
│   │   │   ├── 📁 components
│   │   │   │   ├── 📄 OfficeCanvas.tsx
│   │   │   │   ├── 📄 ToolOverlay.tsx
│   │   │   │   └── 📄 index.ts
│   │   │   ├── 📁 editor
│   │   │   │   ├── 📄 EditorToolbar.tsx
│   │   │   │   ├── 📄 editorActions.ts
│   │   │   │   ├── 📄 editorState.ts
│   │   │   │   └── 📄 index.ts
│   │   │   ├── 📁 engine
│   │   │   │   ├── 📄 characters.ts
│   │   │   │   ├── 📄 gameLoop.ts
│   │   │   │   ├── 📄 index.ts
│   │   │   │   ├── 📄 matrixEffect.ts
│   │   │   │   ├── 📄 officeState.ts
│   │   │   │   └── 📄 renderer.ts
│   │   │   ├── 📁 layout
│   │   │   │   ├── 📄 furnitureCatalog.ts
│   │   │   │   ├── 📄 index.ts
│   │   │   │   ├── 📄 layoutSerializer.ts
│   │   │   │   └── 📄 tileMap.ts
│   │   │   ├── 📁 sprites
│   │   │   │   ├── ⚙️ bubble-permission.json
│   │   │   │   ├── ⚙️ bubble-waiting.json
│   │   │   │   ├── 📄 index.ts
│   │   │   │   ├── 📄 spriteCache.ts
│   │   │   │   └── 📄 spriteData.ts
│   │   │   ├── 📄 colorize.ts
│   │   │   ├── 📄 floorTiles.ts
│   │   │   ├── 📄 toolUtils.ts
│   │   │   ├── 📄 types.ts
│   │   │   └── 📄 wallTiles.ts
│   │   ├── 📄 App.tsx
│   │   ├── 📄 browserMock.ts
│   │   ├── 📄 changelogData.ts
│   │   ├── 📄 constants.ts
│   │   ├── 🎨 index.css
│   │   ├── 📄 main.tsx
│   │   ├── 📄 notificationSound.ts
│   │   ├── 📄 runtime.ts
│   │   └── 📄 vscodeApi.ts
│   ├── 📁 test
│   │   └── 📄 dev-assets.test.ts
│   ├── ⚙️ .gitignore
│   ├── 📝 README.md
│   ├── 📄 eslint.config.js
│   ├── 🌐 index.html
│   ├── ⚙️ package-lock.json
│   ├── ⚙️ package.json
│   ├── ⚙️ tsconfig.app.json
│   ├── ⚙️ tsconfig.json
│   ├── ⚙️ tsconfig.node.json
│   └── 📄 vite.config.ts
├── ⚙️ .editorconfig
├── ⚙️ .git-blame-ignore-revs
├── ⚙️ .gitattributes
├── ⚙️ .gitignore
├── ⚙️ .nvmrc
├── ⚙️ .prettierignore
├── ⚙️ .prettierrc.json
├── ⚙️ .vscodeignore
├── 📝 CHANGELOG.md
├── 📝 CLAUDE.md
├── 📝 CODE_OF_CONDUCT.md
├── 📝 CONTRIBUTING.md
├── 📄 LICENSE
├── 📝 README.md
├── 📝 SECURITY.md
├── 📄 esbuild.js
├── 📄 eslint.config.mjs
├── 🖼️ icon.png
├── ⚙️ package-lock.json
├── ⚙️ package.json
└── ⚙️ tsconfig.json
```

---
*Generated by FileTree Pro Extension*
import { defineConfig } from 'vitepress';
import { withMermaid } from "vitepress-plugin-mermaid";
import pkg from 'git-describe';
const { gitDescribeSync } = pkg;

export default defineConfig(withMermaid({
  title: 'ModRepo',
  description: 'ModRepo',
  cleanUrls: true,
  mermaid: {
    theme: 'classic',
  },
  themeConfig: {
    socialLinks: [
      { icon: 'github', link: 'https://github.com/henkelmax' },
    ],
    nav: [
      {
        text: 'Information',
        items: [
          { text: 'FAQ', link: '/minecraft/faq' },
          { text: 'How to get logs', link: '/minecraft/how_to_get_logs' },
        ]
      },
      {
        text: 'Mods',
        items: [
          { text: 'Simple Voice Chat', link: '/minecraft/voicechat/overview' },
          { text: 'Ultimate Car Mod', link: '/minecraft/car/overview' },
          { text: 'Peek', link: '/minecraft/peek/wiki/overview' },
        ]
      },
      { text: 'Privacy', link: '/privacy' },
    ],
    sidebar: {
      '/minecraft/voicechat/': [
        {
          text: 'General',
          items: [
            { text: 'Overview', link: '/minecraft/voicechat/overview' },
            { text: 'FAQ', link: '/minecraft/voicechat/faq' },
            { text: 'Credits', link: '/minecraft/voicechat/credits' },
            { text: 'Downloads', link: '/minecraft/voicechat/downloads' },
            {
              text: 'Addons', link: '/minecraft/voicechat/addons',
              items: [
                { text: 'Modrinth Collection', link: 'https://modrinth.com/collection/m4J6DQJK' },
              ]
            },
            { text: 'Discord', link: 'https://discord.gg/4dH2zwTmyX' },
            { text: 'Issues', link: 'https://github.com/henkelmax/simple-voice-chat/issues' },
            { text: 'GitHub', link: 'https://github.com/henkelmax/simple-voice-chat' },
          ]
        },
        {
          text: 'Wiki',
          items: [
            { text: 'Installation', link: '/minecraft/voicechat/wiki/installation' },
            {
              text: 'Setup',
              items: [
                { text: 'Client Setup', link: '/minecraft/voicechat/wiki/client_setup' },
                {
                  text: 'Server Setup',
                  link: '/minecraft/voicechat/wiki/server_setup',
                  items: [
                    { text: 'Minecraft Hosting Provider', link: '/minecraft/voicechat/wiki/server_setup_mc_hosting' },
                    { text: 'Self Hosted', link: '/minecraft/voicechat/wiki/server_setup_self_hosted' },
                  ]
                },
                { text: 'Proxy Setup', link: '/minecraft/voicechat/wiki/proxy_setup' },
              ]
            },
            {
              text: 'Configuration',
              link: '/minecraft/voicechat/wiki/configuration',
              items: [
                { text: 'Client Config File', link: '/minecraft/voicechat/wiki/client_config' },
                { text: 'Server Config File', link: '/minecraft/voicechat/wiki/server_config' },
                { text: 'Proxy Config File', link: '/minecraft/voicechat/wiki/proxy_config' },
              ]
            },
            { text: 'Troubleshooting Problems', link: '/minecraft/voicechat/wiki/troubleshooting' },
            { text: 'Key Bindings', link: '/minecraft/voicechat/wiki/key_bindings' },
            { text: 'Compatibility', link: '/minecraft/voicechat/wiki/compatibility' },
            { text: 'Supported Versions', link: '/minecraft/voicechat/wiki/supported_versions' },
            { text: 'Commands', link: '/minecraft/voicechat/wiki/commands' },
            { text: 'Permissions', link: '/minecraft/voicechat/wiki/permissions' },
            { text: 'MacOS Microphone Permissions', link: '/minecraft/voicechat/wiki/macos' },
            { text: 'Icons', link: '/minecraft/voicechat/wiki/icons' },
          ]
        },
        {
          text: 'Support',
          items: [
            { text: 'Get a Support Key', link: '/minecraft/voicechat/wiki/support' }
          ]
        },
        {
          text: 'API',
          items: [
            { text: 'Overview', link: '/minecraft/voicechat/api/overview' },
            { text: 'Getting Started', link: '/minecraft/voicechat/api/getting_started' },
            { text: 'Your Plugin', link: '/minecraft/voicechat/api/your_plugin' },
            { text: 'Registering Events', link: '/minecraft/voicechat/api/registering_events' },
            { text: 'Example Projects', link: '/minecraft/voicechat/api/example_projects' },
            { text: 'Examples', link: '/minecraft/voicechat/api/examples' },
            { text: 'Javadocs', link: 'https://voicechat.modrepo.de/' },
            { text: 'Old Javadocs', link: '/minecraft/voicechat/api/old_javadocs' },
          ]
        },
      ],
      '/minecraft/peek/': [
        {
          text: 'Wiki',
          items: [
            { text: 'Overview', link: '/minecraft/peek/wiki/overview' },
            { text: 'Setup', link: '/minecraft/peek/wiki/setup' },
            { text: 'Configuration', link: '/minecraft/peek/wiki/configuration' },
            { text: 'Shulker Box Hints', link: '/minecraft/peek/wiki/shulker_box_hints' },
            { text: 'Data Strings', link: '/minecraft/peek/wiki/data_strings' },
            { text: 'Item Names', link: '/minecraft/peek/wiki/item_names' },
            { text: 'Resource Packs', link: '/minecraft/peek/wiki/resource_packs' },
          ]
        },
        {
          text: 'General',
          items: [
            { text: 'FAQ', link: '/minecraft/peek/faq' },
            { text: 'Credits', link: '/minecraft/peek/credits' },
          ]
        }
      ],
      '/minecraft/car/': [
        {
          text: 'General',
          items: [
            { text: 'Overview', link: '/minecraft/car/overview' },
            { text: 'FAQ', link: '/minecraft/car/faq' },
            { text: 'Credits', link: '/minecraft/car/credits' },
          ]
        },
        {
          text: 'Wiki',
          items: [
            { text: 'Fuel Production', link: '/minecraft/car/wiki/fuel_production' },
            { text: 'Car Crafting', link: '/minecraft/car/wiki/car_crafting' },
            { text: 'Vehicle Operation', link: '/minecraft/car/wiki/vehicle_operation' },
            { text: 'Road Construction', link: '/minecraft/car/wiki/road_construction' },
            { text: 'Crafting Recipes', link: '/minecraft/car/wiki/crafting_recipes' },
          ]
        }
      ]
    },
    footer: {
      message: `ModRepo Release ${gitDescribeSync().hash}`,
      copyright: '© Max Henkel'
    }
  },
  sitemap: {
    hostname: 'https://modrepo.de'
  }
}));

我建议不要一开始就把所有项目文档接进来，而是先把 `dev.kumose.cc`**&#x20;作为一个完整、可独立运行的文档门户建立起来**，然后再逐步接入各个项目。

这里有一个关键原则：

**先建站点骨架，再接入项目文档，最后做自动化发布。**

这样可以先确定网站的整体体验、项目组织方式和统一规范，不会因为某个项目的文档还没整理好，就影响整个站点的建设。

## **一、先确定最终的网站结构**

`dev.kumose.cc` 是唯一的开发文档入口。

建议第一版规划如下：

```
dev.kumose.cc/
│
├── /                         首页：Kumo 开发者门户
│
├── /kconfig/                 Kconfig 文档
├── /melon/                   Melon 文档
├── /turalyon/                Turalyon 文档
├── /kumo-ui/                 Kumo UI 文档
├── /kumodocs/                KumoDocs 文档
│
└── /projects/                项目索引（可选）
```

首页不是某一个项目的文档首页，而是整个 Kumo 开发生态的入口。

首页应该提供：

- Kumo 开发生态介绍。
- 项目分类和项目入口。
- 各项目简介。
- 文档搜索入口。
- 开发指南和贡献指南。

[Dev Portal Overview | Mia-Platform Documentation](https://images.openai.com/static-rsc-4/uevbbPIb2XKW99qPhrIC247peTM8CVDX83AxapFV-EiwcmqwodcnQkz-_3mZH_X3YaBoeYMgMmy05ikvg-8-nUNH9e6qXhlZcFLswOAog4REI0W_hfaXXCVKamXYE2bHzZuChhqz5jqVgPm42iqwOwEc7krOOc0urb4w44d3iME?purpose=inline)

[Webpixels : Modern Docs Homepage by Webpixels on Dribbble](https://images.openai.com/static-rsc-4/5NMnXwAp0i-IGB7RQl1FjIsF4aMYTlZ7Jhj5LVnox9X2sOrpSGKF8hTCis-HB-1ssKQOfBEVwV0KValwM09FvN44yQv1Tyy9j9OLMdAH_HNPyuI4kX-u5P3d3DlIm9p_3BD6WKCAv-YPE8hpr2AKA7-wMt64HI8ikc7C4aDYZgY?purpose=inline)

[Gabe Wyatt - Projects - Documentation Platform](https://images.openai.com/static-rsc-4/z4SJJi3sSJDCUTR4aqgv1ScVxdljoGNUSwOk1bSB-cppt2lRarSUpfOHsYo6QZ6sm-hGWa1N653gLLGktEFBrUeSDTQZabqB1raqND8i6DzqpfyhGTqaC_X14CUzPHMFTDbXxUnyhmvbLtCsquAIIhjcCE37jk1Z0MW_eVvI1V8?purpose=inline)

[Mintlify - The Knowledge Platform Built for Agents](https://images.openai.com/static-rsc-4/YmzOgXcDbY7p7Wd6F5ci4kIVfEclMFmVSDSUKn0UX3UMb1gpssnLj1eOtRk2hS3v193JzWU65YG3WzyZfIm_zUlESKmu-5v7i1RpyGFfLX9ZQC7QDMw5kR2OtOG-K5Y5pa57p0TKASM5ZVOmy_ozyAGd0Lao24hFkA0q2a2GM0k?purpose=inline)

14

## **二、以 kumodocs/apps/docs 建立第一个站点**

这里需要明确一个区别：

- `apps/docs`：采用 Fumadocs 的文档站点实现。
- `dev.kumose.cc`：整个 Kumo 生态的统一文档门户。

我建议第一阶段直接使用当前 `kumodocs` 仓库，不再另外创建一个新网站项目。

先保留它现有的 Next.js、Fumadocs、MDX 编译体系，在其上增加门户首页和项目组织能力。

## **三、第一阶段：先建立门户，不急着接入多个仓库**

我建议先完成下面这些工作。

| 工作       | 具体内容                   | 结果              |
| -------- | ---------------------- | --------------- |
| 1. 门户首页  | 设计 Kumo 开发生态首页         | `/`             |
| 2. 项目注册  | 建立统一项目清单               | 项目名称、简介、分类、仓库地址 |
| 3. 项目入口  | 每个项目有独立文档入口            | `/kconfig/` 等   |
| 4. 文档范本  | 确定 `apps/docs` 的项目文档规范 | 后续项目可以复制遵循      |
| 5. 导航和搜索 | 全站导航、跨项目搜索             | 统一检索            |
| 6. 发布    | 建立 dev 环境部署流程          | `dev.kumose.cc` |

这里建议先只放两个项目：

- `kumodocs`：保留现有文档，作为范本。
- `kconfig`：作为第一个外部项目接入验证。

这样可以同时验证内部文档和外部仓库文档的集成。

## **四、第二阶段：建立项目文档规范**

每个项目的文档统一采用类似结构：

```
docs/
├── index.mdx
├── meta.json
├── getting-started/
│   ├── index.mdx
│   └── installation.mdx
├── guides/
├── concepts/
├── reference/
└── public/
    └── images/
```

这是建议的基础模板，不要求每个项目必须拥有所有章节。

需要统一的是：

- MDX 编写方式。
- 页面元数据。
- 图片和附件引用规则。
- 导航配置。
- 代码示例风格。
- 文档版本和项目版本的关系。

## **五、第三阶段：统一构建多个项目**

建议在 `kumodocs` 中建立一个项目清单：

```
kumodocs/
├── apps/
│   └── docs/
├── docs-sources/
│   └── manifest.json
├── scripts/
│   └── fetch-docs.py
└── .github/
    └── workflows/
```

项目清单负责登记各项目：

```
{
  "projects": [
    {
      "name": "kumodocs",
      "repository": "kumo-group/kumodocs",
      "ref": "master",
      "docs": "apps/docs/content/docs",
      "route": "kumodocs",
      "enabled": true
    },
    {
      "name": "kconfig",
      "repository": "kumo-go/kconfig",
      "ref": "master",
      "docs": "docs",
      "route": "kconfig",
      "enabled": true
    }
  ]
}
```

注意：这里的路径是待核实的配置示例，尤其是 kumodocs 自身的实际内容目录，必须根据仓库现有结构确定，不能直接假定。

构建过程：

**GitHub 项目仓库**

每个项目独立维护 docs

**fetch-docs.py**

读取清单、拉取指定版本、校验文档

**统一文档源**

按项目路由组织内容

**KumoDocs / Fumadocs**

统一编译、导航、搜索

**dev.kumose.cc**

统一发布

Fumadocs 本身支持多个内容 source，也提供 Workspace 处理多仓库文档的思路。但我们需要先确认当前 kumodocs fork 中的实际版本和 API，再决定用统一 staging 目录还是多个 Workspace。

[image](https://www.google.com/s2/favicons?domain=https://www.fumadocs.dev\&sz=32)

Fumadocs+2



## **六、第四阶段：部署 dev.kumose.cc**

部署方面先确定为一个独立的 dev 环境：

```
dev.kumose.cc
       │
       ▼
   DNS 解析
       │
       ▼
  HTTPS / 反向代理
       │
       ▼
  kumodocs Next.js
       │
       ▼
  统一文档站点
```

Next.js 支持 Node.js 服务或 Docker 自托管；如果采用自有服务器，我倾向于 Node.js 服务配合 Nginx 反向代理。

[image](https://www.google.com/s2/favicons?domain=https://nextjs.org\&sz=32)

nextjs.org+1



具体部署命令、容器配置和 CI/CD，需要根据你现有服务器及部署方式确定，不先假设使用 Vercel 或其他平台。

## **七、我建议实际执行顺序**

1. **检查 kumodocs 当前实现**

   核对 `apps/docs` 的完整目录、首页、路由、内容源、编译和构建脚本。
2. **先完成门户首页**

   建立项目展示、分类、项目入口和全站布局。
3. **确定项目文档范本**

   从现有 `apps/docs` 提炼规范，不破坏现有文档。
4. **接入 kconfig**

   验证跨仓库拉取、图片、相对链接、导航和搜索。
5. **部署 dev.kumose.cc**

   建立真实可访问的开发文档门户。
6. **增加自动化**

   GitHub Actions 负责拉取、构建、校验和发布。

## **现在先确定第一步**

我建议我们先不写拉取脚本，也不急着改 Fumadocs 的 source。

**第一步先把&#x20;**`kumodocs/apps/docs`**&#x20;现有实现完整检查一遍，确定它能否直接作为门户的基础。**

我需要确认一个部署条件：`dev.kumose.cc` 准备部署到你自己的服务器上，还是目前已经有现成的 Web 部署平台？这会影响后面的发布架构，但不影响我们先建设门户本身。
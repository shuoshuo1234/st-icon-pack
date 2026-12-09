# 图标随心 (`st-icon-pack`)

SillyTavern（酒馆）通用第三方全局图标包替换扩展。采用纯 CSS `::before` 覆写与内联 SVG `mask-image` 技术，在不破坏原生 DOM 节点、点击事件、`fa-spin` 动画与状态切换的前提下，统一替换酒馆本体及各类第三方插件的 FontAwesome 图标。

## 核心特性

- **零 DOM 破坏**：动态生成 `<style id="st-icon-pack-override">`，自动继承当前酒馆主题配色（`currentColor`），弹出菜单、新消息与插件内容无需 `MutationObserver` 自动生效。
- **内置 9 个开源图标项目、共 14 套风格**（零外部 CDN 依赖，每套 147 个图标 + 54 条别名，共覆盖 201 个高频 `fa-*` 类名）：

  | 项目 | 可切换风格 | 许可 |
  | --- | --- | --- |
  | MingCute | 线条 / 实心 | Apache-2.0 |
  | Solar | 线条 / 实心 | CC BY 4.0 |
  | Tabler | 线条 / 实心 | MIT |
  | Phosphor | 细线 / 粗线 / 实心 | MIT |
  | Iconsax | 实心 | — |
  | Hugeicons | 线条 | MIT |
  | IconPark | 线条 | Apache-2.0 |
  | Bootstrap | 实心 | MIT |
  | Pixelart | 实心 | MIT |

  - **卡片内切换风格**：同一个项目的实心/线条合并成一张卡片，右侧分段开关直接切，不用在列表里找两个条目
  - **每个项目各自记住所选风格**：切到别的库再回来，还是原来那一档；首次使用默认取最右档（实心）
  - **风格列表可滚动**：固定高度，图标项目再多也不会把面板撑长
  - 以及一键还原 **原生默认（关闭覆写）**
- **顶栏选中显示文字**：可选开启「顶栏选中时显示文字」，未选中显示图标、选中后原地居中显示短文字标签，继承主题或外部字体插件字体。
- **分区域开关与独立大小微调**：支持按区域（顶部导航栏、左下角、右下角、消息操作栏、扩展列表与折叠箭头、QR 助手、弹窗菜单）单独启用/排除及调节尺寸（`0.70x ~ 1.40x`）。
- **自定义 JSON 导入 / 导出 & 页面扫描器**：支持导入本地 `.json` 图标包、导出当前包作模板，并内置页面未覆盖 `fa-*` 图标扫描与一键复制清单。

## 安装方式

在 SillyTavern「扩展 → 安装扩展」中填入仓库地址即可：

```text
https://github.com/shuoshuo1234/st-icon-pack
```

## 自定义图标包 JSON 格式

> 导入时会做安全净化：只保留 `svg / g / path / circle / ellipse / rect / line / polyline / polygon`
> 这些几何标签，以及 `d / cx / cy / r / viewBox / fill / stroke / …` 这类绘图属性。
> `on*` 事件属性、`<script>`、`<foreignObject>`、`href` 等一律剔除 —— 图标包的 SVG 会被用于
> 预览渲染，不净化就等于允许分享者往页面里注入脚本。

```json
{
  "id": "my-custom-pack",
  "name": "我的自定义图标包",
  "author": "YourName",
  "version": "1.0.0",
  "aliases": {
    "fa-times": "fa-xmark",
    "fa-cog": "fa-gear"
  },
  "icons": {
    "fa-gear": "<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 24 24\" fill=\"currentColor\">...</svg>"
  }
}
```

## 开源协议

[MIT License](LICENSE)

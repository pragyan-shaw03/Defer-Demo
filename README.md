# Angular @defer Demo Application

A simple, focused demo application showcasing Angular 19+ `@defer` blocks with all trigger types. This application demonstrates how deferred loading improves performance by loading heavy components only when needed.

## 🔀 Two Versions for Performance Comparison

This repository contains two branches for comprehensive performance analysis:

- **`deferred`** - Uses @defer blocks for lazy loading (recommended)
- **`non-deferred`** - Loads all components immediately (for comparison)

Switch between branches to see the dramatic performance difference!

## 🎯 Features

- **All @defer Trigger Types**: Complete demonstrations of idle, immediate, timer, interaction, hover, viewport, and conditional triggers
- **Heavy Component Examples**: Realistic components (charts, comments, ads, data tables) that benefit from deferring
- **Simple Single-Page Layout**: Clean, easy-to-understand interface
- **No Artificial Loading**: Components load instantly when defer conditions are met
- **Bootstrap UI**: Professional, responsive design

## 🚀 Quick Start

### Prerequisites

- Node.js 18+
- Angular CLI 17+
- Modern browser with @defer support

### Installation & Running

1. **Clone and install dependencies:**
   ```bash
   git clone <repository-url>
   cd defer-demo-app
   npm install
   ```

2. **Start the development server:**
   ```bash
   npm start
   # or
   ng serve
   ```

3. **Open your browser:**
   Navigate to `http://localhost:4200/`

## 📊 Performance Analysis

### Bundle Size Analysis

1. **Build with statistics:**
   ```bash
   npm run build:stats
   ```

2. **Analyze bundle with webpack-bundle-analyzer:**
   ```bash
   npm run analyze
   ```

3. **Compare results:**
   - Look for reduced main bundle size
   - Identify lazy-loaded chunks for deferred components
   - Measure loading performance improvements

### LCP (Largest Contentful Paint) Measurement

1. **Using the built-in tool:**
   - Navigate to the "Performance Analysis" section
   - Click "Measure LCP" to get current measurements
   - Compare results with and without @defer

2. **Using Chrome DevTools:**
   - Open DevTools (F12)
   - Go to Performance tab
   - Record page load
   - Look for LCP markers in the timeline

3. **Using Lighthouse:**
   - Run Lighthouse audit
   - Compare Core Web Vitals before/after @defer implementation

## 🎓 Demo Sections

The application features a single home page with all trigger type demonstrations:

### 1. **on idle** (default)
- Loads when browser is idle
- Best for non-critical content

### 2. **on immediate**
- Loads immediately when defer block is rendered
- Useful for testing and immediate content

### 3. **on timer(3s)**
- Loads after specified time delay
- Good for progressive content loading

### 4. **on interaction**
- Loads when user interacts with specified elements
- Great for user-driven content

### 5. **on hover**
- Loads when user hovers over specified elements
- Perfect for tooltips and previews

### 6. **on viewport**
- Loads when target element enters viewport
- Ideal for below-the-fold content

### 7. **when condition**
- Loads when boolean condition becomes true
- Useful for dynamic content loading

## 🏗️ Architecture

### Simple Component Structure
```
src/app/
├── components/
│   ├── home/                 # Single home page with all demos
│   │   ├── home.component.ts # Main demo component
│   │   ├── home.component.html # All trigger demonstrations
│   │   └── home.component.css # Simple styling
│   └── heavy/                # Heavy components for deferring
│       ├── large-chart/      # Simulated heavy chart
│       ├── comments/         # Comments component
│       ├── ads-widget/       # Advertisement widget
│       └── data-table/       # Large data table
├── app.component.*           # Simple app shell
└── app.routes.ts            # Single route configuration
```

### Heavy Components
Each heavy component simulates realistic scenarios without artificial loading delays:
- **LargeChartComponent**: 1000 data points + heavy calculations (2.56 kB chunk)
- **CommentsComponent**: 500+ comments with replies (4.64 kB chunk)
- **AdsWidgetComponent**: 200 ads with targeting algorithms (4.40 kB chunk)
- **DataTableComponent**: 2000 records with sorting/filtering (6.76 kB chunk)

## 🔧 Building & Deployment

### Development Build
```bash
ng build
```

### Production Build with Stats
```bash
npm run build:stats
```

### Analyze Bundle
```bash
npm run analyze
```

### Bundle Results Comparison

#### Deferred Version (Branch: `deferred`)
- **Initial bundle**: 519.71 kB
- **Main JS**: 91.47 kB
- **Heavy components**: Split into 5 lazy chunks (2.45-6.64 kB each)
- **Total lazy chunks**: 23.45 kB

#### Non-Deferred Version (Branch: `non-deferred`)
- **Initial bundle**: 523.15 kB
- **Main JS**: 254.52 kB (178% larger!)
- **Heavy components**: All included in main bundle
- **Lazy chunks**: None

**Result**: @defer reduces initial JavaScript by 178% (163 kB savings)

## 🔀 Branch Comparison Guide

### Switch Between Versions
```bash
# Switch to deferred version (recommended)
git checkout deferred
npm run build

# Switch to non-deferred version (for comparison)
git checkout non-deferred
npm run build
```

### Performance Analysis
```bash
# Generate detailed bundle stats
npm run build:stats

# Analyze bundle composition
npm run analyze
```

### Compare Results
1. **Bundle Size**: Compare build outputs between branches
2. **Network Performance**: Use Chrome DevTools Network tab
3. **Core Web Vitals**: Run Lighthouse audits on both versions
4. **User Experience**: Test loading behavior on slow networks

See `PERFORMANCE_ANALYSIS.md` for detailed comparison results.

## 🧪 Testing

### Unit Tests
```bash
ng test
```

### E2E Tests
```bash
ng e2e
```

## 📚 Key @defer Concepts

### Basic Syntax
```typescript
@defer {
  <app-heavy-component />
} @placeholder {
  <div>Loading...</div>
} @error {
  <div>Failed to load</div>
}
```

### Trigger Types
```typescript
// Default (idle)
@defer { <app-component /> }

// Specific triggers
@defer (on immediate) { <app-component /> }
@defer (on timer(3s)) { <app-component /> }
@defer (on interaction(button)) { <app-component /> }
@defer (on hover(element)) { <app-component /> }
@defer (on viewport(element)) { <app-component /> }
@defer (when condition) { <app-component /> }
```

### Prefetch Strategies
```typescript
// Prefetch on idle, load on interaction
@defer (on interaction; prefetch on idle) {
  <app-component />
}

// Multiple prefetch triggers
@defer (on click; prefetch on hover; prefetch on idle) {
  <app-component />
}
```

## 🎯 Best Practices

### When to Use @defer
- ✅ Heavy components below the fold
- ✅ Non-critical widgets (ads, comments, analytics)
- ✅ Complex data visualizations
- ✅ Third-party integrations
- ✅ Admin panels and dashboards

### When NOT to Use @defer
- ❌ Critical above-the-fold content
- ❌ Small, lightweight components
- ❌ Components needed for initial user interaction
- ❌ SEO-critical content

### Performance Tips
1. **Use viewport triggers** for below-the-fold content
2. **Combine with prefetch** for better UX
3. **Provide meaningful placeholders** to prevent layout shift
4. **Test on slow networks** to verify benefits
5. **Monitor Core Web Vitals** to measure improvements

## 🔗 Resources

- [Angular @defer Documentation](https://angular.dev/guide/defer)
- [Core Web Vitals](https://web.dev/vitals/)
- [Webpack Bundle Analyzer](https://github.com/webpack-contrib/webpack-bundle-analyzer)
- [Chrome DevTools Performance](https://developer.chrome.com/docs/devtools/performance/)

## 📄 License

This project is licensed under the MIT License - see the LICENSE file for details.

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Add tests if applicable
5. Submit a pull request

---

**Built with Angular 19+ and ❤️ for demonstrating @defer block capabilities**

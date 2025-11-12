# MSS301 Games - Design Document
## Tài Liệu Thiết Kế Giao Diện Web Game

---

## 📋 Mục Lục
1. [Tổng Quan](#tổng-quan)
2. [Design System](#design-system)
3. [Thiết Kế Các Trang](#thiết-kế-các-trang)
4. [Components](#components)
5. [Animation & Interactions](#animation--interactions)
6. [Responsive Design](#responsive-design)

---

## 🎯 Tổng Quan

### Mục Tiêu Thiết Kế
Tạo trải nghiệm người dùng **trực quan, hiện đại** với phong cách gaming, giúp người chơi:
- ✅ Đăng nhập / đăng ký tài khoản dễ dàng
- ✅ Duyệt danh sách game với thumbnail bắt mắt
- ✅ Xem chi tiết từng game (mô tả, hình ảnh, đánh giá)
- ✅ Lọc game theo thể loại (category)
- ✅ Quản lý game (thêm, sửa, xóa)

### Phong Cách Thiết Kế
- **Theme**: Dark Mode Gaming UI
- **Tone màu**: Tối chủ đạo với điểm nhấn **Neon Purple & Pink**
- **Typography**: Bold, rõ ràng, dễ đọc trên nền tối
- **Layout**: Card-based, Grid responsive
- **Animation**: Smooth, subtle, không gây mất tập trung

---

## 🎨 Design System

### Color Palette

#### Primary Colors
```css
--bg-primary: #030712        /* Gray-950 - Background chính */
--bg-secondary: #111827      /* Gray-900 - Background phụ */
--bg-card: rgba(17, 24, 39, 0.5)  /* Gray-900/50 - Card background */
```

#### Accent Colors (Neon)
```css
--neon-purple: #8b5cf6       /* Purple-500 */
--neon-purple-light: #a78bfa /* Purple-400 */
--neon-pink: #ec4899          /* Pink-500 */
--neon-cyan: #06b6d4          /* Cyan-500 */
```

#### Text Colors
```css
--text-primary: #ffffff       /* White */
--text-secondary: #9ca3af    /* Gray-400 */
--text-muted: #6b7280        /* Gray-500 */
```

#### Status Colors
```css
--success: #22c55e           /* Green-500 */
--error: #ef4444             /* Red-500 */
--warning: #eab308           /* Yellow-500 */
--info: #3b82f6              /* Blue-500 */
```

### Typography

#### Font Family
```css
font-family: 'Inter', -apple-system, BlinkMacSystemFont, 'Segoe UI', sans-serif;
```

#### Font Sizes
```css
--text-xs: 0.75rem      /* 12px */
--text-sm: 0.875rem     /* 14px */
--text-base: 1rem       /* 16px */
--text-lg: 1.125rem     /* 18px */
--text-xl: 1.25rem      /* 20px */
--text-2xl: 1.5rem      /* 24px */
--text-3xl: 1.875rem    /* 30px */
--text-4xl: 2.25rem     /* 36px */
--text-5xl: 3rem        /* 48px */
```

### Spacing System
```css
--space-1: 0.25rem   /* 4px */
--space-2: 0.5rem    /* 8px */
--space-3: 0.75rem   /* 12px */
--space-4: 1rem      /* 16px */
--space-6: 1.5rem    /* 24px */
--space-8: 2rem      /* 32px */
--space-12: 3rem     /* 48px */
--space-16: 4rem     /* 64px */
```

### Border Radius
```css
--radius-sm: 0.375rem   /* 6px */
--radius-md: 0.5rem     /* 8px */
--radius-lg: 0.75rem    /* 12px */
--radius-xl: 1rem       /* 16px */
--radius-2xl: 1.5rem    /* 24px */
--radius-full: 9999px   /* Circle */
```

### Shadows & Effects
```css
--shadow-sm: 0 1px 2px 0 rgb(0 0 0 / 0.05);
--shadow-md: 0 4px 6px -1px rgb(0 0 0 / 0.1);
--shadow-lg: 0 10px 15px -3px rgb(0 0 0 / 0.1);
--shadow-xl: 0 20px 25px -5px rgb(0 0 0 / 0.1);
--shadow-neon: 0 0 20px rgba(139, 92, 246, 0.3);
```

### Gradient Presets
```css
/* Hero Gradient */
background: linear-gradient(to bottom right, #030712, rgba(88, 28, 135, 0.2), #030712);

/* Purple-Pink Gradient */
background: linear-gradient(to right, #8b5cf6, #ec4899);

/* Text Gradient */
background: linear-gradient(to right, #a78bfa, #ec4899);
-webkit-background-clip: text;
-webkit-text-fill-color: transparent;
```

---

## 🖼️ Thiết Kế Các Trang

### 1. Login / Register Page

#### Layout Structure
```
┌─────────────────────────────────────────┐
│                                         │
│              [LOGO ICON]                │ ← Gamepad Icon với animation
│                                         │
│           MSS301 Games                  │ ← Gradient Text (Purple → Pink)
│      Your Ultimate Gaming Portal        │ ← Subtitle
│                                         │
│   ┌───────────────────────────────┐    │
│   │   Login to Continue           │    │
│   │                               │    │
│   │  👤 Username                  │    │ ← Icon + Input Field
│   │  [________________]           │    │
│   │                               │    │
│   │  🔒 Password                  │    │ ← Icon + Input Field
│   │  [________________]           │    │
│   │                               │    │
│   │  [ LOGIN NOW ]                │    │ ← Neon Purple Button
│   │                               │    │
│   │  Demo: admin / hashed_pwd_1   │    │ ← Helper text
│   └───────────────────────────────┘    │
│                                         │
└─────────────────────────────────────────┘
```

#### Visual Details
- **Background**: Gradient from gray-950 via purple-950/20 to gray-950
- **Logo**: Gamepad2 icon với animation subtle (rotate cycle)
- **Card**: Glass-morphism effect
  - Background: `rgba(17, 24, 39, 0.5)`
  - Border: `1px solid rgba(139, 92, 246, 0.2)`
  - Backdrop-blur: `10px`
  - Border-radius: `1.5rem`
  - Padding: `2rem`
  
- **Input Fields**:
  - Background: `rgba(31, 41, 55, 0.5)`
  - Border: `1px solid rgba(55, 65, 81, 1)`
  - Border-radius: `0.75rem`
  - Icon position: Absolute left
  - Hover: Border color → Purple-500
  - Focus: Border color → Purple-500 + Glow effect

- **Login Button**:
  - Background: Gradient Purple-600 → Pink-600
  - Hover: Darker gradient + Scale 1.02
  - Active: Scale 0.98
  - Padding: `0.75rem`
  - Border-radius: `0.75rem`
  - Font: Bold, White

#### Animation
```javascript
// Card entrance
initial: { opacity: 0, scale: 0.9 }
animate: { opacity: 1, scale: 1 }
transition: { duration: 0.5 }

// Logo animation
animate: { rotate: [0, 10, -10, 0] }
transition: { duration: 2, repeat: Infinity, repeatDelay: 3 }
```

---

### 2. Home / Game List Page

#### Layout Structure
```
┌──────────────────────────────────────────────────────────┐
│  [NAVBAR: Logo | Search | User Avatar | Logout]          │
├──────────────────────────────────────────────────────────┤
│  Container                                               │
│  ┌────────────────────────────────────────────────────┐ │
│  │  Game Library                                      │ │ ← Large heading
│  │  Discover and manage your game collection          │ │ ← Subtitle
│  └────────────────────────────────────────────────────┘ │
│                                                          │
│  ┌─────────────────────────┐  ┌──────────────────┐     │
│  │ 🔍 Search games...      │  │ 🎯 All Categories│     │ ← Filter bar
│  └─────────────────────────┘  └──────────────────┘     │
│                                                          │
│  ┌──────┐ ┌──────┐ ┌──────┐ ┌──────┐                  │
│  │ Game │ │ Game │ │ Game │ │ Game │                  │ ← Grid layout
│  │  1   │ │  2   │ │  3   │ │  4   │                  │
│  │ ⭐4.5│ │ ⭐4.8│ │ ⭐4.2│ │ ⭐4.9│                  │
│  └──────┘ └──────┘ └──────┘ └──────┘                  │
│  ┌──────┐ ┌──────┐ ┌──────┐ ┌──────┐                  │
│  │ Game │ │ Game │ │ Game │ │ Game │                  │
│  │  5   │ │  6   │ │  7   │ │  8   │                  │
│  └──────┘ └──────┘ └──────┘ └──────┘                  │
│                                                          │
└──────────────────────────────────────────────────────────┘
```

#### Visual Details

**Header Section**:
- Title: `text-4xl md:text-5xl` font-bold
- "Game" in white, "Library" với gradient purple → pink
- Subtitle: Gray-400

**Search Bar**:
- Width: Full (flex-1)
- Background: `rgba(17, 24, 39, 0.5)`
- Border: `rgba(139, 92, 246, 0.2)`
- Border-radius: `1rem`
- Icon: Search (left absolute)
- Placeholder: Gray-500
- Focus: Purple-500 border + glow

**Category Filter**:
- Min-width: `200px`
- Same style as search bar
- Icon: Filter (left absolute)
- Dropdown with all categories

**Games Grid**:
- Grid: `grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4`
- Gap: `1.5rem`
- Stagger animation khi load

---

### 3. Game Card Component (Chi Tiết)

#### Card Structure
```
┌─────────────────────────────┐
│                             │ ← Game Thumbnail
│     [GAME IMAGE]            │   (Height: 192px)
│                             │
│  ⭐ 4.5                     │ ← Rating badge (top-right)
├─────────────────────────────┤
│ Game Title Here             │ ← Title (truncate)
│ This is a short game desc.. │ ← Description (2 lines)
│                             │
│ 💵 Price:         $49.99    │
│ 📦 Stock:         15 units  │
│ 📅 Release:       Jan 2024  │
│                             │
│ [  Edit  ] [ Delete ]       │ ← Action buttons
└─────────────────────────────┘
```

#### Visual Details

**Card Container**:
- Background: `rgba(17, 24, 39, 0.5)` + backdrop-blur
- Border: `rgba(139, 92, 246, 0.2)`
- Border-radius: `1rem`
- Overflow: hidden
- Hover effects:
  - Transform: `translateY(-8px)` + `scale(1.02)`
  - Shadow: `0 0 20px rgba(139, 92, 246, 0.2)`
  - Image scale: `1.1`

**Thumbnail Section**:
- Height: `192px` (h-48)
- Overflow: hidden
- Image: object-cover, transition scale on hover
- Overlay gradient: `linear-gradient(to top, rgba(17, 24, 39, 1), transparent)`
- Images: Random từ `public/images/thumbnail/`

**Rating Badge**:
- Position: Absolute top-right (12px)
- Background: `rgba(234, 179, 8, 0.9)` (Yellow-500)
- Padding: `0.25rem 0.5rem`
- Border-radius: `0.5rem`
- Icon: Star (filled)
- Text: Bold, white

**Title**:
- Font: `text-xl` bold
- Color: White
- Hover: Purple-400
- Truncate: Single line

**Description**:
- Font: `text-sm`
- Color: Gray-400
- Line-clamp: 2 lines
- Min-height: 40px

**Details Section**:
- Icon + Label + Value pairs
- Icons: DollarSign, Package, Calendar
- Label color: Gray-400
- Value color: 
  - Price: Green-400
  - Stock: Green-400 (>0) / Red-400 (=0)
  - Release: Purple-400

**Action Buttons**:
- 2 buttons: Edit + Delete
- Flex: 1 (equal width)
- Edit:
  - Background: Purple-600
  - Hover: Purple-700
  - Icon: Edit
- Delete:
  - Background: `rgba(239, 68, 68, 0.2)`
  - Border: `rgba(239, 68, 68, 0.3)`
  - Color: Red-400
  - Icon: Trash2

#### Animation
```javascript
// Card entrance (stagger)
initial: { opacity: 0, y: 20 }
animate: { opacity: 1, y: 0 }
transition: { delay: index * 0.1 }

// Card hover
whileHover: { y: -8, scale: 1.02 }
```

---

### 4. Navbar Component

#### Layout Structure
```
┌─────────────────────────────────────────────────────────────┐
│  🎮 MSS301 Games  |  Home  |  Add Game  |  User: Admin  [↪] │
└─────────────────────────────────────────────────────────────┘
```

#### Visual Details

**Container**:
- Height: `64px` (h-16)
- Background: `rgba(17, 24, 39, 0.95)` + backdrop-blur
- Border-bottom: `rgba(139, 92, 246, 0.2)`
- Position: Sticky top-0
- Z-index: 50

**Logo**:
- Icon: Gamepad2 (Purple-500)
- Text: Gradient Purple → Pink
- Font: `text-2xl` bold
- Hover: Icon → Purple-400

**Navigation Links**:
- Color: Gray-300
- Hover: Purple-400
- Icons: Home, PlusCircle
- Transition: smooth

**User Section**:
- Welcome text: Gray-300
- Username: Purple-400, font-semibold
- Logout button:
  - Background: `rgba(239, 68, 68, 0.2)`
  - Border: `rgba(239, 68, 68, 0.3)`
  - Color: Red-400
  - Icon: LogOut
  - Hover: Darker background

---

### 5. Add/Edit Game Page

#### Layout Structure
```
┌──────────────────────────────────────────────────────────┐
│  [NAVBAR]                                                │
├──────────────────────────────────────────────────────────┤
│  Container                                               │
│  ┌────────────────────────────────────────────────────┐ │
│  │  Add New Game / Edit Game                          │ │
│  │                                                     │ │
│  │  ┌─────────────────────────────────────────────┐  │ │
│  │  │ Form Card                                    │  │ │
│  │  │                                              │  │ │
│  │  │  Game Title                                  │  │ │
│  │  │  [_____________________________]             │  │ │
│  │  │                                              │  │ │
│  │  │  Description                                 │  │ │
│  │  │  [_____________________________]             │  │ │
│  │  │  [_____________________________]             │  │ │
│  │  │                                              │  │ │
│  │  │  Category         Price        Stock         │  │ │
│  │  │  [__________]    [$____]      [_____]       │  │ │
│  │  │                                              │  │ │
│  │  │  Rating          Release Date                │  │ │
│  │  │  [__________]    [__________]                │  │ │
│  │  │                                              │  │ │
│  │  │  [Cancel]  [Save Game]                       │  │ │
│  │  └──────────────────────────────────────────────┘  │ │
│  └────────────────────────────────────────────────────┘ │
└──────────────────────────────────────────────────────────┘
```

#### Visual Details

**Page Header**:
- Title: "Add New Game" hoặc "Edit Game"
- Font: `text-4xl` bold
- Gradient text: Purple → Pink
- Icon: PlusCircle hoặc Edit

**Form Card**:
- Background: `rgba(17, 24, 39, 0.5)` + backdrop-blur
- Border: `rgba(139, 92, 246, 0.2)`
- Border-radius: `1.5rem`
- Padding: `2rem`
- Max-width: `800px`
- Margin: auto

**Input Fields**:
- Background: `rgba(31, 41, 55, 0.5)`
- Border: `rgba(55, 65, 81, 1)`
- Border-radius: `0.75rem`
- Padding: `0.75rem 1rem`
- Focus: Purple-500 border
- Label: Gray-300, font-medium

**Textarea** (Description):
- Rows: 4
- Same style as input
- Resize: vertical

**Select Dropdown** (Category):
- Same style as input
- Custom arrow icon

**Grid Layout** (Price, Stock, Rating, Date):
- Grid: `grid-cols-1 md:grid-cols-2`
- Gap: `1rem`

**Action Buttons**:
- Cancel:
  - Background: `rgba(107, 114, 128, 0.2)`
  - Border: `rgba(107, 114, 128, 0.3)`
  - Color: Gray-400
- Save:
  - Background: Gradient Purple-600 → Pink-600
  - Color: White
  - Bold
  - Hover: Scale 1.02

---

### 6. Game Detail Page (Modal)

#### Layout Structure
```
┌─────────────────────────────────────────────────┐
│  ╳                                              │ ← Close button
│                                                 │
│  ┌─────────────────────────────────────────┐   │
│  │                                         │   │ ← Large banner
│  │       [GAME BANNER IMAGE]               │   │
│  │                                         │   │
│  └─────────────────────────────────────────┘   │
│                                                 │
│  Game Title                            ⭐ 4.8  │
│  ────────────────────────────────────────────  │
│                                                 │
│  📝 Description                                 │
│  This is a detailed description of the game... │
│                                                 │
│  🎮 Category: Action                           │
│  💵 Price: $49.99                              │
│  📦 Stock: 15 units available                  │
│  📅 Release Date: January 15, 2024             │
│                                                 │
│  ┌──────────────────┐  ┌──────────────────┐   │
│  │  🎮 Play Now     │  │  ❤️ Wishlist     │   │ ← Action buttons
│  └──────────────────┘  └──────────────────┘   │
│                                                 │
│  ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━  │
│                                                 │
│  Similar Games                                 │
│  ┌──────┐ ┌──────┐ ┌──────┐                   │
│  │ Game │ │ Game │ │ Game │                   │
│  └──────┘ └──────┘ └──────┘                   │
└─────────────────────────────────────────────────┘
```

#### Visual Details

**Modal Overlay**:
- Background: `rgba(0, 0, 0, 0.8)`
- Backdrop-blur: `8px`
- Z-index: 100

**Modal Container**:
- Background: `rgba(17, 24, 39, 0.95)` + backdrop-blur
- Border: `rgba(139, 92, 246, 0.3)`
- Border-radius: `1.5rem`
- Max-width: `900px`
- Padding: `2rem`
- Box-shadow: Neon glow

**Close Button**:
- Position: Absolute top-right
- Icon: X
- Color: Gray-400
- Hover: Red-400

**Banner Image**:
- Height: `400px`
- Border-radius: `1rem`
- Object-fit: cover
- Margin-bottom: `1.5rem`

**Title Section**:
- Title: `text-3xl` bold, white
- Rating: Badge với Star icon (right side)
- Divider: Gray-700

**Details Grid**:
- Icon + Label + Value
- Icons: Package (Category), DollarSign, Package, Calendar
- Spacing: `1rem`

**Action Buttons**:
- Play Now:
  - Background: Gradient Purple → Pink
  - Icon: Gamepad2
  - Full width on mobile
- Add to Wishlist:
  - Background: `rgba(239, 68, 68, 0.2)`
  - Border: `rgba(239, 68, 68, 0.3)`
  - Color: Red-400
  - Icon: Heart

**Similar Games Section**:
- Title: "Similar Games"
- Grid: 3 columns
- Mini game cards (simplified version)

---

## 🧩 Components

### Reusable Components

#### 1. LoadingSpinner
```jsx
Visual:
- Centered on screen
- Loader icon (lucide-react)
- Color: Purple-500
- Animation: spin
- Size: 48px
```

#### 2. EmptyState
```jsx
Visual:
- Centered content
- Icon: PackageOpen (large, gray)
- Title: "No games found"
- Subtitle: "Try adjusting your filters"
- Color scheme: Gray tones
```

#### 3. Modal
```jsx
Visual:
- Overlay: Black with opacity
- Container: Glass-morphism card
- Close button: Top-right
- Animation: Fade + scale in
- Scrollable content
```

#### 4. Toast Notifications
```jsx
Visual:
- Position: Top-right
- Background: `rgba(17, 24, 39, 0.95)` + blur
- Border: Colored based on type
  - Success: Green
  - Error: Red
  - Info: Blue
- Progress bar: Purple → Pink gradient
- Auto-close: 3 seconds
```

---

## 🎬 Animation & Interactions

### Hover Effects

**Card Hover**:
```javascript
transform: translateY(-8px) scale(1.02)
box-shadow: 0 0 20px rgba(139, 92, 246, 0.2)
transition: all 0.3s ease
```

**Button Hover**:
```javascript
scale: 1.02
brightness: 1.1
transition: all 0.2s ease
```

**Image Hover** (Inside card):
```javascript
transform: scale(1.1)
transition: transform 0.3s ease
```

### Page Transitions

**Page Enter**:
```javascript
initial: { opacity: 0, y: 20 }
animate: { opacity: 1, y: 0 }
transition: { duration: 0.5 }
```

**Stagger Children** (Grid):
```javascript
items.map((item, index) => ({
  initial: { opacity: 0, y: 20 },
  animate: { opacity: 1, y: 0 },
  transition: { delay: index * 0.1 }
}))
```

### Micro-interactions

**Logo Animation** (Navbar):
```javascript
// Subtle pulse
animate: { scale: [1, 1.05, 1] }
transition: { duration: 2, repeat: Infinity }
```

**Loading Spinner**:
```javascript
animate: { rotate: 360 }
transition: { duration: 1, repeat: Infinity, ease: "linear" }
```

**Rating Star**:
```javascript
// Sparkle effect on hover
whileHover: { scale: 1.2, rotate: [0, -10, 10, 0] }
```

---

## 📱 Responsive Design

### Breakpoints
```css
/* Mobile */
@media (max-width: 640px) { /* sm */ }

/* Tablet */
@media (min-width: 768px) { /* md */ }

/* Desktop */
@media (min-width: 1024px) { /* lg */ }

/* Large Desktop */
@media (min-width: 1280px) { /* xl */ }
```

### Layout Adjustments

#### Mobile (< 640px)
- Navbar: Compact, hamburger menu (optional)
- Search & Filter: Stack vertically
- Game Grid: 1 column
- Form: Single column
- Padding: Reduced (`1rem`)
- Font sizes: Smaller scale

#### Tablet (640px - 1024px)
- Navbar: Full navigation
- Search & Filter: Horizontal
- Game Grid: 2 columns
- Form: Mixed (some fields side-by-side)

#### Desktop (> 1024px)
- Navbar: Full with all features
- Game Grid: 3-4 columns
- Form: 2 columns for small fields
- Max container width: `1280px`

---

## 🖼️ Image Assets

### Thumbnail Images
**Location**: `public/images/thumbnail/`

**Naming Convention**:
```
game-thumbnail-01.jpg
game-thumbnail-02.jpg
game-thumbnail-03.jpg
...
```

**Specifications**:
- Dimensions: 16:9 ratio (e.g., 1920x1080, 800x450)
- Format: JPEG or WebP
- Size: < 200KB (optimized)
- Fallback: Placeholder với game title

**Random Selection Logic**:
```javascript
// Pseudo-code
const thumbnails = [
  '/images/thumbnail/game-thumbnail-01.jpg',
  '/images/thumbnail/game-thumbnail-02.jpg',
  // ...
];

const randomThumbnail = thumbnails[Math.floor(Math.random() * thumbnails.length)];
```

### Placeholder Strategy
```javascript
// If image fails to load
const placeholderImage = `https://via.placeholder.com/400x225/1a1a2e/8b5cf6?text=${encodeURIComponent(game.gameTitle)}`;
```

---

## 🎯 User Flow

### 1. Login Flow
```
Landing (Login Page)
  ↓
Enter credentials
  ↓
Click "Login Now"
  ↓
Authentication
  ↓ (Success)
Redirect to Home
```

### 2. Browse Games Flow
```
Home Page
  ↓
View game grid
  ↓
Use search/filter (optional)
  ↓
Hover over card (preview)
  ↓
Click card → Game Detail Modal
```

### 3. Add Game Flow
```
Home Page
  ↓
Click "Add Game" (Navbar)
  ↓
Fill form (title, description, etc.)
  ↓
Select category
  ↓
Click "Save Game"
  ↓
Toast notification (Success)
  ↓
Redirect to Home
```

### 4. Edit Game Flow
```
Home Page
  ↓
Hover over game card
  ↓
Click "Edit" button
  ↓
Form pre-filled with data
  ↓
Modify fields
  ↓
Click "Save Changes"
  ↓
Toast notification
  ↓
Redirect to Home
```

### 5. Delete Game Flow
```
Home Page
  ↓
Hover over game card
  ↓
Click "Delete" button
  ↓
Confirmation dialog
  ↓
Confirm deletion
  ↓
Toast notification
  ↓
Grid updates (game removed)
```

---

## 🎨 Visual Inspiration References

### Cảm Hứng Thiết Kế
1. **Steam** - Game library grid layout
2. **Epic Games Store** - Modern card design
3. **GOG Galaxy** - Dark theme gaming UI
4. **Discord** - Neon accents on dark background
5. **Cyberpunk UI** - Futuristic neon elements
6. **Valorant** - Bold typography + neon colors

### Key Visual Elements
- **Neon Glow Effects**: Subtle shadows với purple/pink
- **Glass-morphism**: Translucent cards với backdrop-blur
- **Bold Typography**: Large headings, easy-to-read
- **Card-based Layout**: Consistent spacing, hover states
- **Icon Usage**: Lucide-react icons throughout
- **Gradient Accents**: Purple → Pink for CTAs
- **Smooth Animations**: Framer-motion transitions

---

## 🛠️ Technical Implementation Notes

### Tech Stack (Current)
- **Framework**: React 18
- **Build Tool**: Vite
- **Styling**: Tailwind CSS 4
- **Routing**: React Router DOM
- **State Management**: React Query (TanStack)
- **Context**: AuthContext
- **Animations**: Framer Motion
- **Icons**: Lucide React
- **Notifications**: React Toastify

### File Structure
```
src/
  ├── components/          # Reusable UI components
  │   ├── Navbar.jsx
  │   ├── GameCard.jsx
  │   ├── Modal.jsx
  │   ├── LoadingSpinner.jsx
  │   └── EmptyState.jsx
  ├── pages/              # Page components
  │   ├── Login.jsx
  │   ├── Home.jsx
  │   ├── AddGame.jsx
  │   └── EditGame.jsx
  ├── contexts/           # React contexts
  │   └── AuthContext.jsx
  ├── services/           # API services
  │   └── api.service.js
  ├── config/             # Configuration
  │   └── api.js
  └── utils/              # Utility functions
      └── helpers.js
```

---

## ✅ Design Checklist

### Must-Have Features
- [x] Dark mode theme (default)
- [x] Neon purple/pink accents
- [x] Responsive grid layout
- [x] Smooth hover animations
- [x] Loading states
- [x] Empty states
- [x] Toast notifications
- [x] Icon integration
- [x] Glass-morphism cards
- [x] Gradient text/buttons

### Accessibility
- [ ] Keyboard navigation support
- [ ] Focus indicators (outline)
- [ ] Alt text for images
- [ ] ARIA labels for buttons
- [ ] Color contrast ratio (AAA)
- [ ] Screen reader friendly

### Performance
- [ ] Image lazy loading
- [ ] Code splitting (React.lazy)
- [ ] Debounced search
- [ ] Optimized animations (GPU)
- [ ] Minimize bundle size

---

## 🎨 Design Mockups Preview

### Color Preview
```
████ #030712 - Background
████ #8b5cf6 - Neon Purple
████ #ec4899 - Neon Pink
████ #ffffff - Text Primary
████ #9ca3af - Text Secondary
```

### Typography Preview
```
█████████████ Heading 1 (48px, Bold)
███████████ Heading 2 (36px, Bold)
█████████ Heading 3 (24px, Bold)
███████ Body Text (16px, Regular)
█████ Small Text (14px, Regular)
```

---

## 📝 Notes

### Logo Replacement
Current: "GameVault"
**→ Update to: "MSS301 Games"**

### Brand Identity
- Primary: "MSS301 Games"
- Tagline: "Your Ultimate Gaming Portal"
- Icon: Gamepad2 (Lucide React)

### Future Enhancements
- [ ] Dark/Light mode toggle
- [ ] User profile page
- [ ] Game rating/review system
- [ ] Advanced filtering (price range, date)
- [ ] Wishlist feature
- [ ] Social sharing
- [ ] Game comparison
- [ ] Shopping cart (if ecommerce)

---

## 🚀 Quick Start Guide

### Để Áp Dụng Thiết Kế Này:

1. **Colors**: Đã được setup trong Tailwind config
2. **Typography**: Sử dụng Inter font (đã có)
3. **Components**: Đã có sẵn cấu trúc
4. **Animations**: Sử dụng Framer Motion (đã cài)
5. **Icons**: Import từ Lucide React
6. **Images**: Thêm thumbnails vào `public/images/thumbnail/`

### Thay Đổi Logo:
```jsx
// Navbar.jsx & Login.jsx
<span className="text-2xl font-bold bg-gradient-to-r from-purple-400 to-pink-600 bg-clip-text text-transparent">
  MSS301 Games
</span>
```

---

**Design Document Version**: 1.0  
**Last Updated**: November 12, 2025  
**Designer**: GitHub Copilot  
**Client**: MSS301 Games

---

*Tài liệu này mô tả chi tiết thiết kế giao diện cho ứng dụng MSS301 Games. Tất cả thông số màu sắc, kích thước, và animation đã được tối ưu cho trải nghiệm gaming hiện đại.*

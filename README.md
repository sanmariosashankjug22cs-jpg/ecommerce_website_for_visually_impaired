# AccessShop - Accessible E-Commerce Website

## Overview
AccessShop is a fully accessible e-commerce website specifically designed for visually impaired users. The website follows WCAG 2.1 Level AA guidelines and incorporates comprehensive accessibility features to ensure an inclusive shopping experience for all users.

## 🎯 Key Accessibility Features

### 1. **Screen Reader Optimization**
- Semantic HTML5 elements throughout
- Comprehensive ARIA labels and landmarks
- ARIA live regions for dynamic content announcements
- Descriptive alt text for all images
- Proper heading hierarchy (h1-h6)
- Skip-to-content links

### 2. **Keyboard Navigation**
- Full keyboard accessibility (no mouse required)
- Clear focus indicators on all interactive elements
- Logical tab order
- Keyboard shortcuts:
  - `Alt + H`: Navigate to Home
  - `Alt + P`: Navigate to Products
  - `Alt + C`: Navigate to Cart
  - `Alt + 1`: Toggle High Contrast Mode
  - `Alt + 2`: Increase Font Size
  - `Alt + 3`: Decrease Font Size
  - `Alt + R`: Read Page Content

### 3. **Visual Accessibility**
- **High Contrast Mode**: Toggle between normal and high contrast themes
- **Adjustable Font Sizes**: Three size options (Normal, Large, Extra Large)
- **Atkinson Hyperlegible Font**: Specially designed for low vision readers
- **Color Contrast**: Minimum 4.5:1 ratio for all text
- **Large Touch Targets**: Minimum 44x44px for all interactive elements
- **Clear Focus Indicators**: 3px solid outlines with 2px offset

### 4. **Audio Feedback**
- **Text-to-Speech**: Built-in page reader using Web Speech API
- **Audio Cues**: Sound effects for actions (add to cart, errors, etc.)
- **Voice Announcements**: Real-time feedback for user actions
- **Toggle Control**: Enable/disable audio feedback as needed

### 5. **Responsive Design**
- Mobile-friendly layout
- Touch-optimized controls
- Flexible grid system
- Breakpoints at 768px for tablets and phones

### 6. **Additional Features**
- Persistent user preferences (saved in localStorage)
- Reduced motion support for users who prefer minimal animations
- Print-friendly styles
- Accessible form validation
- Clear error messages

## 📁 File Structure

```
Ec/
├── index.html          # Home page
├── products.html       # Products catalog page
├── cart.html          # Shopping cart page
├── style.css          # Main stylesheet with accessibility features
├── app.js             # Core JavaScript functionality
├── products.js        # Products page specific functionality
├── cart.js            # Cart page specific functionality
└── README.md          # This file
```

## 🚀 Getting Started

### Running Locally

1. **Clone or download the project**
   ```
   No build process required - pure HTML, CSS, and JavaScript
   ```

2. **Open in browser**
   - Simply open `index.html` in any modern web browser
   - Or use a local server:
     ```bash
     # Python 3
     python -m http.server 8000
     
     # Node.js (with http-server)
     npx http-server
     ```

3. **Navigate to**
   ```
   http://localhost:8000
   ```

### Browser Compatibility
- Chrome/Edge: ✅ Full support
- Firefox: ✅ Full support
- Safari: ✅ Full support
- Opera: ✅ Full support

**Note**: Text-to-Speech features require a modern browser with Web Speech API support.

## 🎨 Accessibility Controls

### Control Panel (Top of every page)
Located at the top of each page for easy access:

1. **🌓 High Contrast**: Toggle high contrast mode (yellow on black)
2. **A+ Larger Text**: Increase font size
3. **A- Smaller Text**: Decrease font size
4. **🔊 Audio Feedback**: Enable/disable audio cues
5. **📢 Read Page**: Read page content aloud using text-to-speech

### Preferences Persistence
All user preferences are automatically saved and restored:
- High contrast mode setting
- Font size preference
- Audio feedback preference
- Shopping cart contents

## 🛍️ Shopping Features

### Product Browsing
- Filter by category (Electronics, Accessories, Wearables, Audio)
- Sort by price, rating, or name
- Detailed product descriptions
- Star ratings with screen reader support

### Shopping Cart
- Add/remove items
- Adjust quantities
- Real-time price calculations
- Order summary with subtotal, shipping, and tax
- Free shipping on orders over $100

### Checkout
- Accessible form validation
- Clear error messages
- Progress indicators
- Confirmation announcements

## 🎯 WCAG 2.1 Compliance

### Level AA Compliance Checklist
- ✅ **1.1.1** Non-text Content: All images have alt text
- ✅ **1.3.1** Info and Relationships: Semantic HTML and ARIA
- ✅ **1.4.3** Contrast (Minimum): 4.5:1 ratio maintained
- ✅ **1.4.4** Resize Text: Text can be resized to 200%
- ✅ **2.1.1** Keyboard: All functionality available via keyboard
- ✅ **2.1.2** No Keyboard Trap: Users can navigate away from all elements
- ✅ **2.4.1** Bypass Blocks: Skip-to-content links provided
- ✅ **2.4.3** Focus Order: Logical tab order throughout
- ✅ **2.4.7** Focus Visible: Clear focus indicators
- ✅ **3.2.4** Consistent Identification: Consistent UI patterns
- ✅ **3.3.1** Error Identification: Clear error messages
- ✅ **3.3.2** Labels or Instructions: All inputs labeled
- ✅ **4.1.2** Name, Role, Value: Proper ARIA implementation

## 🔧 Technical Implementation

### HTML
- Semantic elements (header, nav, main, section, article, footer)
- ARIA landmarks and roles
- Proper heading structure
- Descriptive link text

### CSS
- CSS Custom Properties for theming
- High contrast mode via body class
- Font size scaling via body classes
- Focus indicators with outline and offset
- Responsive design with media queries
- Print styles

### JavaScript
- Web Speech API for text-to-speech
- Web Audio API for sound effects
- localStorage for persistence
- Event delegation for performance
- Keyboard event handling
- ARIA live region updates

## 🎓 Best Practices Implemented

1. **Progressive Enhancement**: Core functionality works without JavaScript
2. **Mobile First**: Responsive design starting from mobile
3. **Performance**: Lazy loading images, minimal dependencies
4. **Security**: No inline scripts, proper escaping
5. **Maintainability**: Clear code structure, comments, modular design
6. **User Control**: Users can customize their experience
7. **Feedback**: Clear feedback for all user actions
8. **Error Handling**: Graceful degradation and error messages

## 📱 Testing with Screen Readers

### Recommended Screen Readers
- **NVDA** (Windows) - Free
- **JAWS** (Windows) - Commercial
- **VoiceOver** (macOS/iOS) - Built-in
- **TalkBack** (Android) - Built-in
- **ChromeVox** (Chrome Extension) - Free

### Testing Checklist
- [ ] Navigate using Tab key only
- [ ] Test all keyboard shortcuts
- [ ] Verify all images have alt text
- [ ] Check ARIA announcements
- [ ] Test form validation
- [ ] Verify cart functionality
- [ ] Test high contrast mode
- [ ] Test font size adjustments
- [ ] Verify audio feedback

## 🌟 Future Enhancements

Potential improvements for future versions:
- [ ] Voice command navigation
- [ ] Braille display support
- [ ] Multiple language support
- [ ] Advanced product search with voice
- [ ] Wishlist functionality
- [ ] Order history
- [ ] User account management
- [ ] Payment integration
- [ ] Real-time chat support with screen reader optimization

## 📞 Support

For accessibility support or to report issues:
- Email: accessibility@accessshop.com
- Phone: 1-800-555-1234 (24/7)

## 📄 License

This is a demonstration project created for educational purposes.

## 🙏 Acknowledgments

- **Atkinson Hyperlegible Font** by Braille Institute
- **WCAG Guidelines** by W3C
- **Web Speech API** by W3C
- Designed with input from accessibility experts and visually impaired users

---

**Built with ❤️ for accessibility and inclusion**

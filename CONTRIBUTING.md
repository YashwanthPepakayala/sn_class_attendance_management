# Contributing to AttendanceX Enterprise

Thank you for your interest in contributing to AttendanceX Enterprise! This document provides guidelines and instructions for contributing to our project.

## 🤝 Code of Conduct

By participating in this project, you agree to abide by our [Code of Conduct](CODE_OF_CONDUCT.md). Please read it before contributing.

## 🚀 Getting Started

### Prerequisites

- Node.js 16+ and npm
- ServiceNow instance access
- ServiceNow SDK 4.x
- Git knowledge
- Basic understanding of React and ServiceNow

### Development Setup

1. **Fork and Clone**
   ```bash
   git clone https://github.com/yourusername/attendancex-enterprise.git
   cd attendancex-enterprise
   ```

2. **Install Dependencies**
   ```bash
   npm install
   ```

3. **Setup ServiceNow Connection**
   - Copy `now.config.json.example` to `now.config.json`
   - Update with your ServiceNow instance details

4. **Start Development**
   ```bash
   npm run build
   npm run deploy
   ```

## 📋 How to Contribute

### Reporting Issues

Before creating an issue, please:

1. **Search existing issues** to avoid duplicates
2. **Use the issue templates** provided
3. **Provide detailed information** including:
   - Steps to reproduce
   - Expected behavior
   - Actual behavior
   - Screenshots (if applicable)
   - Environment details

### Suggesting Features

Feature requests are welcome! Please:

1. **Check the roadmap** first
2. **Use the feature request template**
3. **Explain the use case** and business value
4. **Provide mockups** or wireframes if possible

### Pull Requests

#### Process

1. **Create a feature branch**
   ```bash
   git checkout -b feature/your-feature-name
   ```

2. **Make your changes**
   - Follow coding standards
   - Add tests for new functionality
   - Update documentation

3. **Test thoroughly**
   ```bash
   npm run test
   npm run build
   ```

4. **Commit with conventional commits**
   ```bash
   git commit -m "feat: add attendance export feature"
   ```

5. **Push and create PR**
   ```bash
   git push origin feature/your-feature-name
   ```

#### PR Guidelines

- **Use clear, descriptive titles**
- **Reference related issues** with `Fixes #123`
- **Provide detailed description** of changes
- **Include screenshots** for UI changes
- **Ensure all checks pass**
- **Request review** from maintainers

## 📝 Coding Standards

### React/JavaScript

- Use **functional components** with hooks
- Follow **React best practices**
- Use **camelCase** for variables and functions
- Use **PascalCase** for components
- Add **PropTypes** for all components
- Write **comprehensive JSDoc comments**

```javascript
/**
 * AttendanceCard component for displaying student attendance status
 * @param {Object} props - Component props
 * @param {string} props.studentName - Student's full name
 * @param {string} props.status - Attendance status (present/absent/late)
 * @returns {JSX.Element} Rendered attendance card
 */
const AttendanceCard = ({ studentName, status }) => {
    // Implementation
};
```

### ServiceNow Fluent

- Follow **ServiceNow naming conventions**
- Use **proper scoping** with application prefix
- Add **comprehensive comments**
- Follow **Fluent API best practices**

```typescript
// Define attendance table with proper naming and documentation
export const u_class_attendance = Table({
    name: 'u_class_attendance',
    label: 'Class Attendance',
    schema: {
        // Field definitions with proper labeling
        u_student: ReferenceColumn({
            label: 'Student',
            reference: 'sys_user',
            mandatory: true
        })
    }
});
```

### CSS/Styling

- Use **CSS custom properties** for theming
- Follow **BEM methodology** for class naming
- Use **mobile-first** responsive design
- Maintain **accessibility standards**
- Keep **consistent spacing** and typography

```css
/* Use semantic class names */
.attendance-card {
    /* Base styles */
}

.attendance-card__header {
    /* Header specific styles */
}

.attendance-card--present {
    /* Status modifier */
}
```

## 🧪 Testing

### Required Tests

- **Unit tests** for all utility functions
- **Component tests** for React components
- **Integration tests** for ServiceNow APIs
- **Accessibility tests** for UI components

### Testing Guidelines

- Use **descriptive test names**
- **Test edge cases** and error conditions
- **Maintain high coverage** (>90%)
- **Mock external dependencies**

```javascript
describe('AttendanceService', () => {
    describe('saveAttendance', () => {
        it('should save attendance record successfully', async () => {
            // Test implementation
        });
        
        it('should handle API errors gracefully', async () => {
            // Error handling test
        });
    });
});
```

## 📚 Documentation

### Required Documentation

- **README updates** for new features
- **API documentation** for new endpoints
- **Component documentation** with examples
- **Configuration guides** for new settings

### Documentation Standards

- Use **clear, concise language**
- Include **code examples**
- Provide **step-by-step instructions**
- Add **screenshots** for UI features
- Keep **up-to-date** with code changes

## 🏷️ Commit Message Guidelines

Use **Conventional Commits** specification:

### Format
```
<type>[optional scope]: <description>

[optional body]

[optional footer(s)]
```

### Types

- **feat**: New feature
- **fix**: Bug fix
- **docs**: Documentation changes
- **style**: Code style changes (formatting, etc.)
- **refactor**: Code refactoring
- **test**: Adding or updating tests
- **chore**: Maintenance tasks

### Examples

```bash
feat(attendance): add bulk attendance marking
fix(reports): resolve date filtering issue
docs(api): update attendance API documentation
style(ui): improve button hover states
```

## 🔄 Development Workflow

### Branch Strategy

- **main**: Production-ready code
- **develop**: Integration branch for features
- **feature/**: Feature development branches
- **bugfix/**: Bug fix branches
- **release/**: Release preparation branches

### Release Process

1. **Feature development** in feature branches
2. **Merge to develop** via PR
3. **Testing** in develop branch
4. **Release branch** creation
5. **Final testing** and bug fixes
6. **Merge to main** and tag release
7. **Deploy** to production

## 🎯 Areas for Contribution

### High Priority

- **Mobile responsiveness** improvements
- **Accessibility** enhancements
- **Performance** optimizations
- **Test coverage** increases
- **Documentation** updates

### Feature Ideas

- **Advanced analytics** dashboard
- **Automated notifications** system
- **Bulk import/export** functionality
- **Integration** with external systems
- **Multi-language** support

### Good First Issues

Look for issues labeled `good-first-issue` in our issue tracker. These are typically:

- **Documentation** improvements
- **UI/UX** enhancements
- **Small feature** additions
- **Bug fixes** with clear reproduction steps

## 💬 Communication

### Channels

- **GitHub Issues**: Bug reports and feature requests
- **GitHub Discussions**: General questions and ideas
- **Email**: security@attendancex.com for security issues

### Response Times

- **Issues**: We aim to respond within 48 hours
- **Pull Requests**: Review within 72 hours
- **Security Issues**: Response within 24 hours

## 🏆 Recognition

Contributors are recognized in:

- **README contributors section**
- **Release notes** acknowledgments
- **Annual contributor** spotlight
- **Swag and prizes** for significant contributions

## 📞 Getting Help

Need help contributing? Reach out:

- **GitHub Discussions** for general questions
- **Issue comments** for specific issue help
- **Email**: contributors@attendancex.com

---

Thank you for contributing to AttendanceX Enterprise! Your contributions make this project better for everyone. 🚀

# 🚀 Deployment Checklist & Production Ready Guide

## Pre-Deployment Checklist

### Frontend
- [ ] Build production bundle: `npm run build`
- [ ] Test production build: `npm run preview`
- [ ] Update API URL in .env (production endpoint)
- [ ] Update Stripe public key (production key)
- [ ] Remove console.logs from components
- [ ] Test all routes work
- [ ] Verify responsive design
- [ ] Check mobile performance
- [ ] Optimize images
- [ ] Update meta tags in index.html
- [ ] Set up 404 page

### Backend
- [ ] Connect to production MongoDB (Atlas)
- [ ] Set NODE_ENV=production in .env
- [ ] Update Stripe to production keys
- [ ] Generate strong JWT secrets (32+ chars)
- [ ] Set CORS origins correctly
- [ ] Test all API endpoints
- [ ] Run security audit: `npm audit`
- [ ] Add rate limiting
- [ ] Set up request logging
- [ ] Configure HTTPS/SSL
- [ ] Test error handling
- [ ] Verify webhook URL is correct

### Database
- [ ] Create MongoDB Atlas cluster
- [ ] Set up backups
- [ ] Create read-only user for analytics
- [ ] Create admin user
- [ ] Index database for performance
- [ ] Test backup/restore
- [ ] Set up monitoring

### Security
- [ ] Enable HTTPS/SSL certificate
- [ ] Set security headers (helmet.js)
- [ ] Configure CSP (Content Security Policy)
- [ ] Set up CORS whitelist
- [ ] Enable rate limiting
- [ ] Set secure cookies (HttpOnly, Secure)
- [ ] Update password hashing (optional: upgrade from PBKDF2)
- [ ] Enable two-factor authentication
- [ ] Set up DDoS protection (Cloudflare)
- [ ] Configure firewall rules

### DevOps & Deployment
- [ ] Dockerize application
- [ ] Set up Docker registry
- [ ] Configure CI/CD pipeline (GitHub Actions)
- [ ] Choose cloud provider (AWS, Heroku, DigitalOcean)
- [ ] Set up load balancing
- [ ] Configure auto-scaling
- [ ] Set up monitoring (Datadog, New Relic)
- [ ] Configure logging (ELK stack, CloudWatch)
- [ ] Set up error tracking (Sentry)
- [ ] Configure uptime monitoring

### Performance
- [ ] Enable gzip compression
- [ ] Set up CDN (CloudFront, Cloudflare)
- [ ] Optimize database queries
- [ ] Implement caching strategy
- [ ] Minify CSS/JavaScript
- [ ] Lazy load images
- [ ] Enable service workers
- [ ] Test Core Web Vitals
- [ ] Optimize bundle size
- [ ] Set up performance monitoring

### Testing
- [ ] End-to-end tests (Cypress)
- [ ] Unit tests (Jest)
- [ ] Integration tests
- [ ] Load testing
- [ ] Security penetration test
- [ ] Cross-browser testing
- [ ] Mobile device testing
- [ ] Payment flow testing (Stripe)

---

## Production Environment Setup

### AWS EC2 Deployment

```bash
# 1. SSH into instance
ssh -i key.pem ec2-user@your-instance-ip

# 2. Install Node.js
curl -fsSL https://rpm.nodesource.com/setup_18.x | sudo bash -
sudo yum install -y nodejs

# 3. Install MongoDB client
sudo amazon-linux-extras install -y mongodb

# 4. Clone repository
git clone <your-repo-url>
cd paintworld

# 5. Backend setup
cd backend
npm install --production
cp .env.example .env
# Edit .env with production values

# 6. Frontend build
cd ../frontend
npm install --production
npm run build
# Copy dist/ to /var/www/paintworld

# 7. Start backend with PM2
npm install -g pm2
pm2 start "npm run start" --name "paintworld-backend"
pm2 save
pm2 startup

# 8. Configure Nginx (reverse proxy)
sudo amazon-linux-extras install -y nginx
# Edit /etc/nginx/nginx.conf to proxy to port 4000
sudo systemctl start nginx
```

### Heroku Deployment

```bash
# 1. Install Heroku CLI
curl https://cli.heroku.com/install.sh | sh

# 2. Login to Heroku
heroku login

# 3. Create app
heroku create paintworld-app

# 4. Set environment variables
heroku config:set MONGODB_URI=<your-mongodb-uri>
heroku config:set JWT_SECRET=<strong-secret>
heroku config:set STRIPE_SECRET_KEY=<production-key>
# ... etc

# 5. Deploy
git push heroku main

# 6. Verify
heroku open
```

### Docker Deployment

**Dockerfile (Backend)**
```dockerfile
FROM node:18-alpine

WORKDIR /app

COPY package*.json ./
RUN npm install --production

COPY . .

EXPOSE 4000

CMD ["npm", "start"]
```

**Dockerfile (Frontend)**
```dockerfile
FROM node:18-alpine as build

WORKDIR /app

COPY package*.json ./
RUN npm install

COPY . .
RUN npm run build

FROM nginx:alpine

COPY --from=build /app/dist /usr/share/nginx/html
COPY nginx.conf /etc/nginx/nginx.conf

EXPOSE 80

CMD ["nginx", "-g", "daemon off;"]
```

**docker-compose.yml**
```yaml
version: '3.8'

services:
  backend:
    build: ./backend
    ports:
      - "4000:4000"
    environment:
      - MONGODB_URI=mongodb://mongo:27017/paintcommerce
      - JWT_SECRET=${JWT_SECRET}
      - STRIPE_SECRET_KEY=${STRIPE_SECRET_KEY}
    depends_on:
      - mongo

  frontend:
    build: ./frontend
    ports:
      - "3000:80"
    depends_on:
      - backend

  mongo:
    image: mongo:latest
    ports:
      - "27017:27017"
    volumes:
      - mongo-data:/data/db

volumes:
  mongo-data:
```

---

## Monitoring & Maintenance

### Error Tracking (Sentry)

```javascript
// frontend/main.jsx
import * as Sentry from "@sentry/react";

Sentry.init({
  dsn: "https://<key>@sentry.io/<project>",
  tracesSampleRate: 1.0,
});
```

### Performance Monitoring (Datadog)

```javascript
// Track key metrics
performance.mark('color-load-start');
// ... load colors
performance.mark('color-load-end');
performance.measure('color-load', 'color-load-start', 'color-load-end');
```

### Logging

```javascript
// backend/src/index.js
const logger = require('winston');

logger.info('Server started on port 4000');
logger.error('Payment processing failed', error);
```

---

## Health Checks

### Backend Health Endpoint

```javascript
// backend/src/routes/health.js
router.get('/health', (req, res) => {
  res.json({
    status: 'ok',
    timestamp: new Date(),
    uptime: process.uptime(),
    database: mongoConnection.readyState === 1 ? 'connected' : 'disconnected'
  });
});
```

### Database Backups

```bash
# MongoDB Atlas automated backups (enabled by default)

# Manual backup
mongodump --uri "mongodb+srv://user:pass@cluster.mongodb.net/paintcommerce" --out ./backups

# Restore from backup
mongorestore --uri "mongodb+srv://user:pass@cluster.mongodb.net/paintcommerce" ./backups
```

---

## Scaling Strategy

### Horizontal Scaling
- Load balancer (AWS ELB, HAProxy)
- Multiple backend instances
- Sticky sessions for carts
- Redis for session storage

### Vertical Scaling
- Upgrade instance size
- Increase memory/CPU
- Database indexing

### Database Optimization
- Connection pooling
- Query optimization
- Caching layer (Redis)
- Read replicas

---

## Disaster Recovery

### Backup Strategy
- Daily automated backups
- Monthly offsite backups
- Test restore procedures
- Keep 30 days of backups

### RTO/RPO Targets
- RTO (Recovery Time Objective): < 1 hour
- RPO (Recovery Point Objective): < 1 hour

### Incident Response
- Post-incident reviews
- Update runbooks
- Team training
- Automated alerts

---

## Cost Optimization

### Frontend
- Use CDN (CloudFront, Cloudflare) - ~$5-50/month
- Static hosting (S3, Netlify) - ~$1-10/month
- Optimize image sizes
- Enable compression

### Backend
- Reserved instances vs On-demand
- Auto-scaling based on metrics
- Database query optimization
- Cache frequently accessed data

### Database
- MongoDB Atlas shared tier - $0-57/month
- Dedicated tier for production - $57+/month
- Archive old data
- Index optimization

### Monitoring
- AWS CloudWatch included
- Datadog: $15-30/month (entry tier)
- Sentry: $20-100+/month (by quota)
- New Relic: $20+/month

**Estimated Monthly Cost**
- Small: $50-100 (shared resources)
- Medium: $150-300 (dedicated DB)
- Large: $500+ (enterprise setup)

---

## Post-Launch Monitoring

### Key Metrics to Monitor

1. **Uptime**
   - Target: 99.9%
   - Monitor: Application, Database, API

2. **Performance**
   - Page load time: < 3 seconds
   - API response: < 200ms
   - Database query: < 100ms

3. **User Experience**
   - Error rate: < 0.1%
   - Bounce rate: < 40%
   - Conversion rate: > 2%

4. **Business Metrics**
   - Revenue
   - Customer acquisition
   - Churn rate
   - Cart abandonment

### Alerts to Configure

```
- CPU > 80%
- Memory > 85%
- Database connections > 90%
- Error rate > 0.5%
- Response time > 500ms
- Uptime < 99.9%
```

---

## Compliance & Legal

- [ ] GDPR compliance (data collection)
- [ ] PCI DSS (payment processing via Stripe)
- [ ] Terms of Service updated
- [ ] Privacy Policy published
- [ ] Cookie consent banner
- [ ] CCPA compliance (California)
- [ ] Data deletion procedures
- [ ] Regular security audits

---

## Launch Day Checklist

### 24 Hours Before
- [ ] Final testing on production environment
- [ ] Team briefing
- [ ] Backup current system
- [ ] Notify stakeholders
- [ ] Prepare rollback plan

### Launch Day
- [ ] Monitor error rates closely
- [ ] Check database connectivity
- [ ] Verify payment processing
- [ ] Monitor server resources
- [ ] Check logs for errors
- [ ] Test user signup/login
- [ ] Verify email notifications
- [ ] Check analytics implementation

### Post-Launch (24-48 hours)
- [ ] Monitor 24/7
- [ ] Fix critical bugs immediately
- [ ] Gather user feedback
- [ ] Optimize performance
- [ ] Update documentation
- [ ] Plan next features

---

## Maintenance Schedule

### Daily
- Monitor error rates
- Check database health
- Review logs
- Monitor uptime

### Weekly
- Update dependencies
- Security patches
- Performance optimization
- Feature review

### Monthly
- Full system review
- Backup verification
- Scaling assessment
- Cost review

### Quarterly
- Security audit
- Performance audit
- Capacity planning
- Disaster recovery drill

---

## Emergency Procedures

### Database Down
1. Switch to read replicas
2. Restore from latest backup
3. Alert team
4. Update status page
5. Communicate with users

### Payment Processing Down
1. Queue orders in local storage
2. Notify Stripe support
3. Show message to users
4. Process orders when restored

### DDoS Attack
1. Activate Cloudflare DDoS protection
2. Switch to Cloudflare nameservers
3. Monitor traffic
4. Block suspicious IPs
5. Scale infrastructure

---

## Success Metrics (90 days post-launch)

- [ ] 99.95% uptime achieved
- [ ] < 200ms average API response
- [ ] < 2s page load time
- [ ] < 0.05% error rate
- [ ] 500+ active users
- [ ] 50+ transactions
- [ ] 0 security breaches

---

**Status**: Ready for Production Deployment ✅  
**Last Updated**: November 22, 2025  
**Version**: 1.0.0

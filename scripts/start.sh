# بدء التشغيل
echo "🏢 جاري تشغيل OmniSuite..."

# التأكد من تشغيل Docker
if ! command -v docker &> /dev/null; then
    echo "❌ Docker غير مثبت. يرجى تثبيت Docker أولاً"
    exit 1
fi

# تشغيل الخدمات
docker-compose up -d

echo ""
echo "✅ تم تشغيل OmniSuite بنجاح!"
echo ""
echo "📱 Web App:    http://localhost:3000"
echo "🔌 API:         http://localhost:4000"
echo "📚 API Docs:    http://localhost:4000/api/docs"
echo "📧 Mailhog:     http://localhost:8025"
echo "🗄️  PostgreSQL:  localhost:5432"
echo "🔴 Redis:       localhost:6379"
echo ""
echo "لتشغيل migrations: docker-compose exec api npx prisma migrate dev"
echo ""

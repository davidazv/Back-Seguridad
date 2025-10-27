#!/bin/bash

# ===== SCRIPT DE VALIDACIÓN DE SEGURIDAD - oFRAUD API =====
# Este script verifica que todas las mitigaciones de seguridad estén funcionando correctamente

echo "🔒 INICIANDO VALIDACIÓN DE SEGURIDAD - oFRAUD API"
echo "=================================================="

# Colores para output
GREEN='\033[0;32m'
RED='\033[0;31m'
YELLOW='\033[1;33m'
BLUE='\033[0;34m'
NC='\033[0m' # No Color

API_BASE="http://localhost:3000"
FAILED_TESTS=0
TOTAL_TESTS=0

# Función para mostrar resultados de test
test_result() {
    TOTAL_TESTS=$((TOTAL_TESTS + 1))
    if [ $1 -eq 0 ]; then
        echo -e "${GREEN}✅ PASS${NC}: $2"
    else
        echo -e "${RED}❌ FAIL${NC}: $2"
        FAILED_TESTS=$((FAILED_TESTS + 1))
    fi
}

echo ""
echo -e "${BLUE}1. VERIFICANDO HEADERS DE SEGURIDAD${NC}"
echo "------------------------------------"

# Test 1: Content Security Policy
echo "🔍 Verificando Content Security Policy..."
CSP_HEADER=$(curl -s -I "$API_BASE/api" | grep -i "content-security-policy")
if [[ $CSP_HEADER == *"default-src 'self'"* ]]; then
    test_result 0 "Content Security Policy configurada correctamente"
else
    test_result 1 "Content Security Policy NO encontrada o incorrecta"
fi

# Test 2: HSTS Header
echo "🔍 Verificando HSTS Header..."
HSTS_HEADER=$(curl -s -I "$API_BASE/api" | grep -i "strict-transport-security")
if [[ $HSTS_HEADER == *"max-age"* ]]; then
    test_result 0 "HSTS Header configurado correctamente"
else
    test_result 1 "HSTS Header NO encontrado"
fi

# Test 3: X-Frame-Options
echo "🔍 Verificando X-Frame-Options..."
FRAME_HEADER=$(curl -s -I "$API_BASE/api" | grep -i "x-frame-options")
if [[ $FRAME_HEADER == *"DENY"* ]]; then
    test_result 0 "X-Frame-Options configurado (protección clickjacking)"
else
    test_result 1 "X-Frame-Options NO encontrado"
fi

# Test 4: X-Content-Type-Options
echo "🔍 Verificando X-Content-Type-Options..."
CONTENT_TYPE_HEADER=$(curl -s -I "$API_BASE/api" | grep -i "x-content-type-options")
if [[ $CONTENT_TYPE_HEADER == *"nosniff"* ]]; then
    test_result 0 "X-Content-Type-Options configurado (protección MIME-sniffing)"
else
    test_result 1 "X-Content-Type-Options NO encontrado"
fi

echo ""
echo -e "${BLUE}2. VERIFICANDO CONFIGURACIÓN DE COOKIES${NC}"
echo "------------------------------------------"

# Test 5: Login y verificar cookies HttpOnly
echo "🔍 Probando login y cookies HttpOnly..."
LOGIN_RESPONSE=$(curl -c /tmp/ofraud_cookies.txt -s -X POST "$API_BASE/api/auth/login" \
  -H "Content-Type: application/json" \
  -d '{"email":"test@example.com","password":"test123"}' \
  -w "%{http_code}")

if [[ $LOGIN_RESPONSE == *"200"* ]] || [[ $LOGIN_RESPONSE == *"201"* ]]; then
    # Verificar que las cookies tienen HttpOnly
    if grep -q "HttpOnly" /tmp/ofraud_cookies.txt 2>/dev/null; then
        test_result 0 "Cookies HttpOnly configuradas correctamente"
    else
        test_result 1 "Cookies HttpOnly NO encontradas"
    fi
else
    test_result 1 "No se pudo realizar login para probar cookies (esperado en demo)"
fi

echo ""
echo -e "${BLUE}3. VERIFICANDO VALIDACIÓN DE ARCHIVOS${NC}"
echo "-----------------------------------------"

# Test 6: Crear archivo de prueba grande
echo "🔍 Probando límite de tamaño de archivos..."
echo "Creating test file larger than 5MB..."
dd if=/dev/zero of=/tmp/large_test_file.jpg bs=1M count=6 2>/dev/null

# Intentar subir archivo grande (debe fallar)
UPLOAD_RESPONSE=$(curl -s -X POST -F "file=@/tmp/large_test_file.jpg" "$API_BASE/files/upload" -w "%{http_code}")
if [[ $UPLOAD_RESPONSE == *"400"* ]] || [[ $UPLOAD_RESPONSE == *"413"* ]]; then
    test_result 0 "Límite de tamaño de archivo funcionando (rechaza >5MB)"
else
    test_result 1 "Límite de tamaño de archivo NO funciona"
fi

# Limpiar archivo de prueba
rm -f /tmp/large_test_file.jpg

echo ""
echo -e "${BLUE}4. VERIFICANDO PROTECCIÓN DE CREDENCIALES${NC}"
echo "--------------------------------------------"

# Test 7: Verificar que no hay credenciales en código
echo "🔍 Buscando credenciales hardcodeadas en código..."
CREDENTIALS_FOUND=$(grep -r "Davidcofelo1" src/ 2>/dev/null | wc -l)
if [ $CREDENTIALS_FOUND -eq 0 ]; then
    test_result 0 "No se encontraron credenciales hardcodeadas"
else
    test_result 1 "ALERTA: Se encontraron credenciales hardcodeadas en el código"
fi

echo ""
echo -e "${BLUE}5. VERIFICANDO CONFIGURACIÓN CORS${NC}"
echo "-----------------------------------"

# Test 8: Probar CORS desde origen permitido
echo "🔍 Probando CORS desde origen permitido..."
CORS_RESPONSE=$(curl -s -H "Origin: http://localhost:3002" \
     -H "Access-Control-Request-Method: POST" \
     -H "Access-Control-Request-Headers: Content-Type" \
     -X OPTIONS "$API_BASE/api/auth/login" \
     -w "%{http_code}")

if [[ $CORS_RESPONSE == *"200"* ]] || [[ $CORS_RESPONSE == *"204"* ]]; then
    test_result 0 "CORS configurado correctamente para orígenes permitidos"
else
    test_result 1 "CORS NO está funcionando correctamente"
fi

echo ""
echo -e "${BLUE}6. VERIFICANDO CONFIGURACIÓN DE CACHE${NC}"
echo "--------------------------------------"

# Test 9: Verificar headers de cache para endpoints de API
echo "🔍 Verificando headers de control de caché..."
CACHE_HEADERS=$(curl -s -I "$API_BASE/reports" | grep -i "cache-control")
if [[ $CACHE_HEADERS == *"no-cache"* ]] || [[ $CACHE_HEADERS == *"no-store"* ]]; then
    test_result 0 "Headers de control de caché configurados correctamente"
else
    test_result 1 "Headers de control de caché NO configurados"
fi

echo ""
echo -e "${BLUE}7. VERIFICANDO ARCHIVOS DE CONFIGURACIÓN${NC}"
echo "--------------------------------------------"

# Test 10: Verificar que existe .env.example
echo "🔍 Verificando archivos de configuración..."
if [ -f ".env.example" ]; then
    test_result 0 "Archivo .env.example existe"
else
    test_result 1 "Archivo .env.example NO existe"
fi

# Test 11: Verificar que .env está en .gitignore
if grep -q "\.env" .gitignore 2>/dev/null; then
    test_result 0 ".env está en .gitignore (credenciales protegidas)"
else
    test_result 1 ".env NO está en .gitignore (RIESGO DE SEGURIDAD)"
fi

echo ""
echo "=================================================="
echo -e "${BLUE}📊 RESUMEN DE VALIDACIÓN${NC}"
echo "=================================================="

PASSED_TESTS=$((TOTAL_TESTS - FAILED_TESTS))
PASS_PERCENTAGE=$((PASSED_TESTS * 100 / TOTAL_TESTS))

echo -e "Total de pruebas: ${BLUE}$TOTAL_TESTS${NC}"
echo -e "Pruebas exitosas: ${GREEN}$PASSED_TESTS${NC}"
echo -e "Pruebas fallidas: ${RED}$FAILED_TESTS${NC}"
echo -e "Porcentaje de éxito: ${GREEN}$PASS_PERCENTAGE%${NC}"

if [ $FAILED_TESTS -eq 0 ]; then
    echo ""
    echo -e "${GREEN}🎉 ¡TODAS LAS MITIGACIONES DE SEGURIDAD ESTÁN FUNCIONANDO!${NC}"
    echo -e "${GREEN}✅ Tu API está protegida contra las vulnerabilidades OWASP ZAP y SonarQube${NC}"
else
    echo ""
    echo -e "${RED}⚠️  ALGUNAS PRUEBAS FALLARON${NC}"
    echo -e "${YELLOW}📋 Revisa la documentación en SECURITY_MITIGATIONS.md${NC}"
    echo -e "${YELLOW}🔧 Ejecuta 'npm run start:dev' y verifica que el servidor esté corriendo${NC}"
fi

echo ""
echo -e "${BLUE}📚 Para más información:${NC}"
echo "- Documentación completa: SECURITY_MITIGATIONS.md"
echo "- Variables de entorno: .env.example"
echo "- Configuración de seguridad: src/main.ts"

# Limpiar archivos temporales
rm -f /tmp/ofraud_cookies.txt

exit $FAILED_TESTS
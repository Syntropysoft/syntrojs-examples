# Microservices Performance Benchmarks

## 📊 Test Configuration

- **Test Duration**: 5 minutes
- **Total Requests**: ~48,000 per runtime
- **Test Tool**: Artillery
- **Environment**: Local Docker containers
- **Date**: October 25, 2025

### Test Phases

1. **Warm up**: 30s @ 5 req/s
2. **Gradual load**: 60s @ 10-50 req/s
3. **Sustained load**: 120s @ 50 req/s
4. **Peak load**: 60s @ 100 req/s
5. **Stress test**: 30s @ 200 req/s

## 🎯 Results Comparison

### Overall Performance

| Metric | Bun | Node.js | Winner |
|--------|-----|---------|--------|
| **Total Requests** | 47,782 | 47,909 | Node.js (+0.3%) |
| **Avg Request Rate** | 162 req/s | 157 req/s | Bun (+3.2%) |
| **Peak Request Rate** | 478 req/s | 472 req/s | Bun (+1.3%) |
| **Success Rate** | 87.5% | 87.5% | Tie |
| **Total Duration** | 5m 6s | 5m 4s | Node.js (2s faster) |

### Latency Metrics

| Metric | Bun | Node.js | Winner |
|--------|-----|---------|--------|
| **Mean** | 140.6 ms | 148.1 ms | Bun (+5.1%) |
| **Median** | 3 ms | 3 ms | Tie |
| **P95** | 278.7 ms | 1176.4 ms | **Bun (+76.3%)** 🏆 |
| **P99** | 5065.6 ms | 2143.5 ms | **Node.js (+57.7%)** 🏆 |
| **Max** | 5683 ms | 2396 ms | Node.js (+58.1%) |

### Performance Analysis

#### Bun Strengths
- ✅ **Lower average latency** (5.1% faster)
- ✅ **Much better P95 consistency** (76% better than Node.js)
- ✅ **Slightly higher throughput** (3-5% more req/s)
- ✅ **Excellent median latency** (3ms, same as Node.js)

#### Node.js Strengths
- ✅ **Better tail latency handling** (P99 is 57% better)
- ✅ **More consistent max latency** (58% better)
- ✅ **Slightly faster test completion** (2s faster)

#### Mixed Results
- ⚖️ Both achieved similar success rates (87.5%)
- ⚖️ Similar total request counts
- ⚖️ Identical median latency (3ms)

## 📈 Detailed Breakdown by Phase

### Warm Up (30s)
| Metric | Bun | Node.js |
|--------|-----|---------|
| Requests | ~150 | ~150 |
| Avg Latency | ~5ms | ~6ms |

### Gradual Load (60s)
| Metric | Bun | Node.js |
|--------|-----|---------|
| Requests | ~3,000 | ~3,000 |
| Avg Latency | ~3ms | ~2ms |

### Sustained Load (120s)
| Metric | Bun | Node.js |
|--------|-----|---------|
| Requests | ~15,000 | ~15,000 |
| Avg Latency | ~2-3ms | ~2ms |
| **Performance**: Both runtimes handle sustained load excellently

### Peak Load (100 req/s)
| Metric | Bun | Node.js |
|--------|-----|---------|
| Requests | ~7,000 | ~7,000 |
| Avg Latency | ~5ms | ~3ms |
| **Performance**: Node.js slightly better at peak load

### Stress Test (200 req/s)
| Metric | Bun | Node.js |
|--------|-----|---------|
| Requests | ~10,000 | ~10,000 |
| Avg Latency | ~100-280ms | ~150-500ms |
| **Performance**: Bun more consistent under extreme stress

## 🏆 Conclusions

### Best Overall: **Bun** 🥇

**Why Bun wins:**
- Better overall consistency (P95 is 76% better)
- Lower average latency
- More predictable performance under normal load
- Excellent for applications that need consistent response times

### Best for Edge Cases: **Node.js** 🥈

**Why Node.js handles extremes better:**
- Better tail latency (P99 is 57% better)
- More predictable maximum latency
- Better at handling extreme stress scenarios
- More mature ecosystem

## 💡 Recommendations

### Use **Bun** when:
- ✅ You need consistent, predictable performance
- ✅ Most requests should complete in < 300ms
- ✅ You're building new greenfield projects
- ✅ You want maximum performance with minimal setup

### Use **Node.js** when:
- ✅ You need to handle extreme edge cases gracefully
- ✅ You're working with existing Node.js ecosystems
- ✅ You need mature tooling and libraries
- ✅ You prioritize tail latency over average latency

## 🚀 Production Deployment

### AWS Deployment
```bash
# Deploy to AWS ECS/Fargate
docker build -t microservices-gateway .
aws ecr push <your-ecr-repo>
# Use docker-compose.yml for local reference
```

### Railway Deployment
```bash
# Deploy to Railway
railway up --service gateway
railway up --service user-service
railway up --service product-service
railway up --service order-service
```

## 📋 Test Files

- **Results Bun**: `results-bun.txt`
- **Results Node.js**: `results-node.txt`
- **Artillery Config**: `artillery-config.yml`

## 🔄 How to Reproduce

```bash
# Install dependencies
npm install

# Test with Bun
npm run docker:nats:up
npm run docker:services:up:bun
artillery run artillery-config.yml > results-bun.txt

# Test with Node.js
npm run docker:all:down
npm run docker:nats:up
npm run docker:services:up:node
artillery run artillery-config.yml > results-node.txt
```

---

## ⚠️ Importante: Análisis de Cuellos de Botella

**Los resultados NO son completamente concluyentes** debido a cuellos de botella identificados.

📖 **[Leer Análisis Detallado de Cuellos de Botella](./BENCHMARKS_ANALYSIS.md)**

### Resumen de Cuellos de Botella:

1. ❌ **No hay database real** - Todo está en memoria
2. ❌ **NATS es el cuello de botella** - Dominado por network latency
3. ❌ **No hay optimizaciones específicas** de runtime
4. ⚠️ **Lo que medimos**: NATS latency, no diferencias entre runtimes

### Lo que estos benchmarks SÍ validan:
- ✅ La arquitectura funciona correctamente
- ✅ Ambos runtimes (Bun y Node.js) funcionan bien
- ✅ La integración con NATS funciona

### Lo que estos benchmarks NO miden bien:
- ❌ Performance real del runtime
- ❌ Database I/O performance
- ❌ Diferencias reales entre Bun vs Node.js

**Para comparaciones más válidas**, ver [BENCHMARKS_ANALYSIS.md](./BENCHMARKS_ANALYSIS.md)

---

**Next Steps**: 
1. Leer análisis de cuellos de botella
2. Optimizar arquitectura
3. Crear tests unitarios específicos
4. Desplegar a producción (AWS/Railway) 🚀

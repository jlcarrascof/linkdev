# 🏗️ Reporte Técnico: Inicialización de Infraestructura LinkDev

**Proyecto:** LinkDev (LinkedIn Clone)
**Sprint:** 1 - Core & Infrastructure
**Responsable:** Javier Martínez
**Fecha:** 10/02/2026
**Estado:** ✅ COMPLETADO

## 🎯 Objetivos Alcanzados
Se ha establecido exitosamente la arquitectura base para una aplicación escalable tipo SaaS/Red Social, utilizando un enfoque **Serverless** dentro de un **Monorepo**.

### 1. Arquitectura de Monorepo (pnpm workspaces)
* **Logro:** Configuración de un repositorio único para manejar múltiples aplicaciones (`apps/api`, etc.) y librerías compartidas.
* **Solución Técnica:** Implementación de `.npmrc` con `node-linker=hoisted` para resolver conflictos de enlaces simbólicos (symlinks) incompatibles con el entorno de AWS Lambda.

### 2. Infraestructura Serverless (AWS + NestJS)
* **Logro:** Despliegue de una API NestJS completa en AWS Lambda y API Gateway.
* **Stack:** Serverless Framework V4, Node.js 20.x, AWS Lambda (us-east-1).
* **Optimización:** Migración del sistema de construcción de `tsc` a **`esbuild`**. Esto redujo drásticamente el tamaño del paquete y los tiempos de compilación, eliminando la necesidad de subir la carpeta `node_modules` completa.

### 3. Resolución de Inyección de Dependencias (El Reto Principal)
* **Problema:** El empaquetador `esbuild` eliminaba los metadatos de los decoradores (`@Injectable`, `@Controller`) al compilar, rompiendo la inyección de dependencias de NestJS en tiempo de ejecución (Error 500).
* **Solución:** Implementación de una configuración híbrida usando `serverless-esbuild` junto con el plugin `esbuild-plugin-tsc`. Esto fuerza al compilador a preservar los metadatos necesarios para que NestJS funcione correctamente, manteniendo la velocidad de esbuild.

### 4. Entorno de Desarrollo Local
* **Logro:** Configuración de `serverless-offline` para simular AWS API Gateway en `localhost:3000`.
* **Beneficio:** Permite desarrollar y probar la API idénticamente a la nube sin tiempos de espera de despliegue.

## 📊 Estado Actual
* **Endpoint Nube:** Funcional (HTTP 200 - "Hello World!").
* **Endpoint Local:** Funcional.
* **Costos AWS:** $0.00 (Optimizados dentro de la Capa Gratuita).

## ⏭️ Próximos Pasos (Sprint 2)
* Conexión a Base de Datos (MongoDB).
* Implementación de Autenticación.
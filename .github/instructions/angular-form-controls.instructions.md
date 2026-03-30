---
applyTo:
  - "src/app/features/cases/case-form/**/*.{ts,html,css}"
  - "src/app/features/clients/clients-form/**/*.{ts,html,css}"
  - "src/app/features/vehicles/vehicles-form/**/*.{ts,html,css}"
---

## Objetivo
Estandarizar los controles de formularios create/edit en Cases, Clients y Vehicles para mantener paridad funcional, coherencia visual y menor deuda tecnica.

## Reglas Obligatorias
1. Mantener la misma regla funcional entre create y edit para cada modulo.
2. No cambiar Reactive Forms por Template-Driven Forms.
3. No modificar listas, detalles o dashboards salvo dependencia directa del formulario.
4. Evitar refactors generales fuera del alcance de validaciones y UX de formularios.

## Controles Minimos por Campo
- Validaciones base segun tipo de dato: required, min/max, minLength/maxLength, pattern.
- Mensajes de error claros condicionados por touched/dirty o submit intentado.
- Normalizacion de entrada cuando aporte valor: trim, formato consistente, mayusculas cuando aplique.
- Bloqueo/habilitacion dinamica cuando existan reglas de negocio dependientes de otros campos.

## Coherencia de Implementacion
- Reutilizar utilidades y validadores compartidos antes de duplicar logica.
- Mantener nombres de controles y errores consistentes entre TS y template.
- Evitar logica compleja inline en HTML: mover reglas extensas a helpers/metodos del componente.

## Checklist Antes de Cerrar Cambios
- Las reglas de create y edit estan alineadas para el modulo trabajado.
- Todos los campos obligatorios muestran feedback de error util.
- No hay estados imposibles por habilitacion/bloqueo dinamico.
- No se introdujeron cambios colaterales en componentes fuera de formulario.

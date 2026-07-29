-- Radar de Mercado Turístico · Parche V7
-- Agrega nuevamente la sección común "Mirada sobre el turismo" a las 14 subwebs.
-- Mantiene intactas las secciones de problemas, urgencia, soluciones, presupuesto y contacto.
-- La sección se ubica después de "Soluciones que tendrían sentido" y antes de "Contacto opcional".
-- Es idempotente: puede ejecutarse más de una vez sin duplicar la sección.
-- No elimina ni modifica respuestas históricas.

begin;

create or replace function pg_temp.upsert_sector_vision_section(p_content jsonb, p_new_section jsonb)
returns jsonb
language plpgsql
as $$
declare
  item jsonb;
  result jsonb := '[]'::jsonb;
  inserted boolean := false;
begin
  for item in
    select value
    from jsonb_array_elements(coalesce(p_content -> 'sections', '[]'::jsonb))
  loop
    -- Quitamos una versión previa para evitar duplicados y restaurar el bloque común.
    if item ->> 'id' = 'sector_vision' then
      continue;
    end if;

    result := result || jsonb_build_array(item);

    -- Posición preferida: inmediatamente después de Soluciones.
    if item ->> 'id' = 'solutions' and not inserted then
      result := result || jsonb_build_array(p_new_section);
      inserted := true;
    end if;

    -- Respaldo: si no existe Soluciones, se inserta antes del contacto.
    if item ->> 'id' = 'contact' and not inserted then
      result := result - (jsonb_array_length(result) - 1);
      result := result || jsonb_build_array(p_new_section) || jsonb_build_array(item);
      inserted := true;
    end if;
  end loop;

  if not inserted then
    result := result || jsonb_build_array(p_new_section);
  end if;

  return jsonb_set(
    jsonb_set(p_content, '{sections}', result, true),
    '{version}',
    '7'::jsonb,
    true
  );
end;
$$;

update public.market_survey_configs
set
  content = pg_temp.upsert_sector_vision_section(
    content,
    $section${"id":"sector_vision","title":"Mirada sobre el turismo","description":"Un bloque común para comparar la visión de empresas, profesionales y organismos.","active":true,"questions":[{"id":"sector_urgent_problems","type":"multi_select","label":"Desde su perspectiva, ¿cuáles son hoy los problemas más urgentes que enfrenta el turismo?","help":"Elegí hasta 3 para poder comparar respuestas entre segmentos.","placeholder":"","required":true,"active":true,"showInTable":true,"dataRole":"","options":[{"id":"falta_de_planificacion_y_continuidad","label":"Falta de planificación y continuidad de las políticas turísticas","help":"","active":true},{"id":"promocion_insuficiente_o_poco_segmentada","label":"Promoción insuficiente o poco segmentada de destinos y productos","help":"","active":true},{"id":"conectividad_y_transporte","label":"Conectividad y transporte insuficientes o costosos","help":"","active":true},{"id":"infraestructura_y_servicios_basicos","label":"Infraestructura y servicios básicos deficientes","help":"","active":true},{"id":"presion_impositiva_y_costos","label":"Presión impositiva, costos elevados y baja rentabilidad","help":"","active":true},{"id":"informalidad_y_competencia_desleal","label":"Informalidad y competencia desleal","help":"","active":true},{"id":"falta_de_datos_y_medicion","label":"Falta de datos, estadísticas y medición para decidir","help":"","active":true},{"id":"escasa_articulacion_publico_privada","label":"Escasa articulación entre sector público, empresas y profesionales","help":"","active":true},{"id":"baja_profesionalizacion_y_capacitacion","label":"Brechas de profesionalización y capacitación","help":"","active":true},{"id":"falta_de_financiamiento_e_inversion","label":"Falta de financiamiento e inversión","help":"","active":true},{"id":"estacionalidad_y_concentracion_de_la_demanda","label":"Estacionalidad y concentración de la demanda","help":"","active":true},{"id":"dificultad_para_generar_empleo_de_calidad","label":"Dificultad para generar empleo de calidad","help":"","active":true},{"id":"problemas_de_seguridad_accesibilidad_o_sostenibilidad","label":"Problemas de seguridad, accesibilidad o sostenibilidad","help":"","active":true},{"id":"baja_valoracion_social_y_politica_del_turismo","label":"Baja valoración social y política de la actividad turística","help":"","active":true}],"maxSelections":3,"allowOther":true,"otherLabel":"Otro","otherPlaceholder":"Describilo en pocas palabras"},{"id":"public_diagnosis_alignment","type":"scale","label":"¿Qué tan alineadas están hoy las prioridades públicas con los problemas reales de la actividad?","help":"","placeholder":"","required":true,"active":true,"showInTable":true,"dataRole":"","minLabel":"Muy poco alineadas","maxLabel":"Muy alineadas","scaleMin":1,"scaleMax":5},{"id":"public_sector_blind_spot","type":"long_text","label":"¿Qué problema del turismo sentís que hoy está siendo subestimado?","help":"","placeholder":"Opcional. Mencioná un tema concreto.","required":false,"active":true,"showInTable":false,"dataRole":""}]}$section$::jsonb
  ),
  updated_at = now()
where segment_slug in (
  'agencias-viajes',
  'tour-operadores',
  'receptivo-dmc',
  'hoteleria',
  'gastronomia-turistica',
  'atracciones-experiencias',
  'transporte-movilidad',
  'asistencia-finanzas',
  'proveedores-tecnologia',
  'organismos-destinos',
  'camaras-organizaciones',
  'educacion-turismo',
  'medios-turismo',
  'profesionales-turismo'
);

commit;

notify pgrst, 'reload schema';

select
  segment_slug,
  name,
  content ->> 'version' as version,
  jsonb_array_length(content -> 'sections') as secciones,
  exists (
    select 1
    from jsonb_array_elements(content -> 'sections') section
    where section ->> 'id' = 'sector_vision'
  ) as mirada_turismo_activa
from public.market_survey_configs
where segment_slug in (
  'agencias-viajes',
  'tour-operadores',
  'receptivo-dmc',
  'hoteleria',
  'gastronomia-turistica',
  'atracciones-experiencias',
  'transporte-movilidad',
  'asistencia-finanzas',
  'proveedores-tecnologia',
  'organismos-destinos',
  'camaras-organizaciones',
  'educacion-turismo',
  'medios-turismo',
  'profesionales-turismo'
)
order by sort_order, name;

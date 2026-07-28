-- Radar de Mercado Turístico · Enfoque en problemas reales y resultados esperados
-- Aplica el cambio a todas las subwebs existentes.
-- No elimina respuestas. Conserva perfiles, preguntas sectoriales y opciones específicas de "problemas principales".
-- Quita preguntas sobre herramientas utilizadas, inversión, contratación y plazos de compra.
-- Reemplaza el bloque de diagnóstico por preguntas basadas en situaciones concretas, consecuencias,
-- formas actuales de resolverlas y resultados que las personas necesitan alcanzar.

begin;

do $migration$
declare
  r record;
  v_content jsonb;
  v_section jsonb;
  v_questions jsonb;
  v_new_sections jsonb;
  v_problem_section jsonb;
  v_top_question jsonb;
  v_common_questions jsonb := $questions$[{"id":"critical_problem","type":"long_text","label":"De todos ellos, ¿cuál es el problema que hoy más complica su actividad?","help":"Elegí uno. Pensá en el que más afecta los resultados, el tiempo de trabajo o la calidad.","placeholder":"Describí el problema con tus palabras y cómo se manifiesta.","required":true,"active":true,"showInTable":true,"dataRole":""},{"id":"recent_example","type":"long_text","label":"Pensando en la última vez que ocurrió, ¿qué pasó concretamente?","help":"Un caso reciente ayuda a comprender mejor el problema que una respuesta general.","placeholder":"Contá brevemente la situación, qué intentaron hacer y qué resultado tuvo.","required":true,"active":true,"showInTable":false,"dataRole":""},{"id":"problem_frequency","type":"single_select","label":"¿Con qué frecuencia aparece este problema?","help":"","placeholder":"","required":true,"active":true,"showInTable":true,"dataRole":"","firstOption":"Seleccionar...","options":[{"id":"todos_los_dias","label":"Todos o casi todos los días","help":"","active":true},{"id":"varias_veces_semana","label":"Varias veces por semana","help":"","active":true},{"id":"varias_veces_mes","label":"Varias veces por mes","help":"","active":true},{"id":"temporadas_momentos_clave","label":"En temporadas o momentos clave","help":"","active":true},{"id":"situaciones_especificas","label":"Solo en situaciones específicas","help":"","active":true},{"id":"caso_aislado","label":"Fue un caso aislado","help":"","active":true}]},{"id":"impact_areas","type":"multi_select","label":"¿Qué consecuencias genera?","help":"Elegí hasta cinco.","placeholder":"","required":true,"active":true,"showInTable":true,"dataRole":"","options":[{"id":"perdida_tiempo","label":"Pérdida de tiempo","help":"","active":true},{"id":"mayores_costos","label":"Mayores costos","help":"","active":true},{"id":"ingresos_oportunidades_perdidas","label":"Ingresos u oportunidades perdidas","help":"","active":true},{"id":"errores_retrabajo","label":"Errores o trabajo duplicado","help":"","active":true},{"id":"demoras","label":"Demoras en la respuesta o la operación","help":"","active":true},{"id":"reclamos_reputacion","label":"Reclamos o daño en la reputación","help":"","active":true},{"id":"sobrecarga_estres","label":"Sobrecarga o estrés del equipo","help":"","active":true},{"id":"dificultad_coordinar","label":"Dificultad para coordinar personas u organizaciones","help":"","active":true},{"id":"menor_calidad","label":"Menor calidad del servicio o la experiencia","help":"","active":true},{"id":"falta_informacion_decidir","label":"Falta de información para decidir","help":"","active":true},{"id":"riesgo_normativo_operativo","label":"Riesgo normativo u operativo","help":"","active":true},{"id":"frena_crecimiento","label":"Frena el crecimiento o el desarrollo","help":"","active":true}],"maxSelections":5,"allowOther":true,"otherLabel":"Otra consecuencia","otherPlaceholder":"Describila en pocas palabras"},{"id":"urgency","type":"scale","label":"¿Qué tan urgente es resolverlo?","help":"","placeholder":"","required":true,"active":true,"showInTable":true,"dataRole":"","min":1,"max":5,"scaleMin":1,"scaleMax":5,"minLabel":"Puede esperar","maxLabel":"Requiere atención inmediata"},{"id":"current_workaround","type":"long_text","label":"¿Qué hace hoy para resolverlo o, al menos, salir del paso?","help":"Describí el proceso, las personas involucradas y los pasos que suelen seguir.","placeholder":"No hace falta nombrar marcas ni sistemas; interesa entender cómo lo enfrentan en la práctica.","required":true,"active":true,"showInTable":false,"dataRole":""},{"id":"attempted_solutions","type":"long_text","label":"¿Qué probaron hasta ahora? ¿Qué funcionó y qué no?","help":"","placeholder":"Podés mencionar cambios de proceso, acuerdos, capacitación, tecnología u otras medidas.","required":false,"active":true,"showInTable":false,"dataRole":""},{"id":"desired_job","type":"long_text","label":"¿Qué necesitaría poder hacer mejor para que este problema deje de ser una carga?","help":"Pensá en una tarea o resultado concreto.","placeholder":"Por ejemplo: responder más rápido, coordinar mejor, anticiparse, evitar errores o decidir con información.","required":true,"active":true,"showInTable":false,"dataRole":""},{"id":"success_signal","type":"long_text","label":"¿Qué cambio concreto le demostraría que el problema está realmente resuelto?","help":"","placeholder":"Una señal observable: menos demoras, menos reclamos, más previsibilidad, mejor coordinación u otro resultado.","required":true,"active":true,"showInTable":false,"dataRole":""},{"id":"resolution_blockers","type":"multi_select","label":"¿Qué impide resolverlo hoy?","help":"Elegí todas las que correspondan.","placeholder":"","required":true,"active":true,"showInTable":false,"dataRole":"","options":[{"id":"falta_tiempo","label":"Falta de tiempo","help":"","active":true},{"id":"otras_prioridades","label":"Otras prioridades urgentes","help":"","active":true},{"id":"falta_presupuesto","label":"Falta de presupuesto o recursos","help":"","active":true},{"id":"falta_personal","label":"Falta de personal o capacidad operativa","help":"","active":true},{"id":"falta_conocimiento","label":"Falta de conocimiento o experiencia específica","help":"","active":true},{"id":"informacion_datos_insuficientes","label":"Información o datos insuficientes","help":"","active":true},{"id":"coordinacion_interna","label":"Dificultades de coordinación interna","help":"","active":true},{"id":"depende_terceros","label":"Depende de terceros u otras instituciones","help":"","active":true},{"id":"normativa_burocracia","label":"Normativa o burocracia","help":"","active":true},{"id":"no_hay_responsable_claro","label":"No hay un responsable claro","help":"","active":true},{"id":"no_se_encontro_forma_adecuada","label":"Todavía no se encontró una forma adecuada de resolverlo","help":"","active":true}],"allowOther":true,"otherLabel":"Otro freno","otherPlaceholder":"Describilo en pocas palabras"},{"id":"evidence_notes","type":"long_text","label":"¿Hay algo más que ayude a entender este problema?","help":"","placeholder":"Una restricción, un dato, una experiencia o un contexto que no haya aparecido antes.","required":false,"active":true,"showInTable":false,"dataRole":""}]$questions$::jsonb;
  v_generic_top jsonb := $top${"id":"top_problems","type":"multi_select","label":"¿Cuáles son hoy los principales problemas o frenos de su actividad?","help":"Elegí hasta cinco. Después vamos a profundizar en el más importante.","placeholder":"","required":true,"active":true,"showInTable":true,"dataRole":"","options":[{"id":"conseguir_clientes_demanda","label":"Conseguir clientes, visitantes, usuarios u oportunidades","help":"","active":true},{"id":"costos_rentabilidad","label":"Costos elevados o baja rentabilidad","help":"","active":true},{"id":"procesos_lentos_manual","label":"Procesos lentos, manuales o desordenados","help":"","active":true},{"id":"coordinacion_actores","label":"Dificultad para coordinar personas, áreas u organizaciones","help":"","active":true},{"id":"falta_datos","label":"Falta de datos o información para decidir","help":"","active":true},{"id":"estacionalidad","label":"Estacionalidad o demanda poco previsible","help":"","active":true},{"id":"regulacion_burocracia","label":"Regulación, habilitaciones o burocracia","help":"","active":true},{"id":"personal_capacitacion","label":"Falta de personal, capacitación o profesionalización","help":"","active":true},{"id":"calidad_experiencia","label":"Dificultades para sostener la calidad o la experiencia","help":"","active":true},{"id":"visibilidad_promocion","label":"Baja visibilidad, promoción o posicionamiento","help":"","active":true}],"maxSelections":5,"allowOther":true,"otherLabel":"Otro problema","otherPlaceholder":"Describilo en pocas palabras"}$top$::jsonb;
  v_problem_found boolean;
begin
  for r in
    select segment_slug, content
    from public.market_survey_configs
    order by sort_order, name
  loop
    v_content := coalesce(r.content, '{}'::jsonb);
    v_new_sections := '[]'::jsonb;
    v_problem_found := false;

    for v_section in
      select value
      from jsonb_array_elements(coalesce(v_content -> 'sections', '[]'::jsonb))
    loop
      -- Secciones comerciales de versiones anteriores: se omiten.
      if coalesce(v_section ->> 'id', '') in ('purchase', 'solutions') then
        continue;
      end if;

      if v_section ->> 'id' = 'problems' then
        v_problem_found := true;
        v_top_question := null;

        select value
          into v_top_question
        from jsonb_array_elements(coalesce(v_section -> 'questions', '[]'::jsonb))
        where value ->> 'id' = 'top_problems'
        limit 1;

        if v_top_question is null then
          v_top_question := v_generic_top;
        else
          v_top_question := jsonb_set(v_top_question, '{required}', 'true'::jsonb, true);
          v_top_question := jsonb_set(v_top_question, '{active}', 'true'::jsonb, true);
          v_top_question := jsonb_set(v_top_question, '{showInTable}', 'true'::jsonb, true);
          v_top_question := jsonb_set(
            v_top_question,
            '{help}',
            to_jsonb('Elegí hasta cinco. Después vamos a profundizar en el que hoy más pesa.'::text),
            true
          );
        end if;

        v_problem_section := jsonb_build_object(
          'id', 'problems',
          'title', 'El problema que más pesa hoy',
          'description', 'Pensá en situaciones reales y recientes. Queremos entender qué ocurre, qué consecuencias genera y qué debería cambiar.',
          'active', true,
          'questions', jsonb_build_array(v_top_question) || v_common_questions
        );

        v_new_sections := v_new_sections || jsonb_build_array(v_problem_section);
      else
        select coalesce(jsonb_agg(value order by ord), '[]'::jsonb)
          into v_questions
        from jsonb_array_elements(coalesce(v_section -> 'questions', '[]'::jsonb))
             with ordinality as q(value, ord)
        where coalesce(value ->> 'id', '') not in (
          'current_tools',
          'work_tools',
          'hotel_systems',
          'transport_systems',
          'solution_interest',
          'budget_range',
          'buying_timeline',
          'willingness_to_pay',
          'desired_services'
        );

        v_section := jsonb_set(v_section, '{questions}', v_questions, true);

        if v_section ->> 'title' = 'Operación y herramientas' then
          v_section := jsonb_set(v_section, '{title}', to_jsonb('Cómo funciona hoy la actividad'::text), true);
        elsif v_section ->> 'title' = 'Trabajo, desarrollo profesional y herramientas' then
          v_section := jsonb_set(v_section, '{title}', to_jsonb('Trabajo y desarrollo profesional'::text), true);
        end if;

        -- Mantiene el identificador histórico, pero usa una formulación neutral.
        select coalesce(jsonb_agg(
          case
            when value ->> 'id' = 'solution_lead_actors'
              then jsonb_set(value, '{label}', to_jsonb('¿Qué actores deberían liderar las mejoras en los temas prioritarios?'::text), true)
            else value
          end
          order by ord
        ), '[]'::jsonb)
          into v_questions
        from jsonb_array_elements(coalesce(v_section -> 'questions', '[]'::jsonb))
             with ordinality as q(value, ord);

        v_section := jsonb_set(v_section, '{questions}', v_questions, true);
        v_new_sections := v_new_sections || jsonb_build_array(v_section);
      end if;
    end loop;

    if not v_problem_found then
      v_problem_section := jsonb_build_object(
        'id', 'problems',
        'title', 'El problema que más pesa hoy',
        'description', 'Pensá en situaciones reales y recientes. Queremos entender qué ocurre, qué consecuencias genera y qué debería cambiar.',
        'active', true,
        'questions', jsonb_build_array(v_generic_top) || v_common_questions
      );
      v_new_sections := v_new_sections || jsonb_build_array(v_problem_section);
    end if;

    -- Orden recomendado: perfil, contexto operativo, problema central, mirada sectorial y contacto.
    select coalesce(jsonb_agg(value order by
      case value ->> 'id'
        when 'profile' then 10
        when 'operation' then 20
        when 'problems' then 30
        when 'sector_vision' then 40
        when 'contact' then 100
        else 60
      end,
      ord
    ), '[]'::jsonb)
      into v_new_sections
    from jsonb_array_elements(v_new_sections) with ordinality as s(value, ord);

    v_content := jsonb_set(v_content, '{version}', '4'::jsonb, true);
    v_content := jsonb_set(v_content, '{sections}', v_new_sections, true);
    v_content := jsonb_set(v_content, '{page,briefTitle}', to_jsonb('Qué buscamos comprender'::text), true);
    v_content := jsonb_set(
      v_content,
      '{page,briefText}',
      to_jsonb('Qué situaciones generan más fricción, qué consecuencias tienen, cómo se enfrentan hoy y qué debería cambiar para que la actividad funcione mejor.'::text),
      true
    );
    v_content := jsonb_set(
      v_content,
      '{page,briefFootnote}',
      to_jsonb('No evaluamos personas ni organizaciones. Las respuestas se analizarán de forma agregada para identificar patrones y diferencias entre segmentos.'::text),
      true
    );
    v_content := jsonb_set(
      v_content,
      '{page,submitHelp}',
      to_jsonb('La información se utilizará únicamente para el análisis del relevamiento.'::text),
      true
    );
    v_content := jsonb_set(
      v_content,
      '{page,privacyText}',
      to_jsonb('Las respuestas se analizarán de forma agregada y confidencial. El objetivo es comprender problemas reales y prioridades del sector turístico.'::text),
      true
    );

    update public.market_survey_configs
    set content = v_content,
        updated_at = now()
    where segment_slug = r.segment_slug;
  end loop;
end;
$migration$;

commit;
notify pgrst, 'reload schema';

select
  segment_slug,
  name,
  content ->> 'version' as version,
  jsonb_array_length(content -> 'sections') as cantidad_secciones
from public.market_survey_configs
order by sort_order, name;

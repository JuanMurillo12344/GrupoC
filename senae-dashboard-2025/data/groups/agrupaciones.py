import pandas as pd

try:
    # 1. Cargar el dataset especificando la codificación correcta para caracteres en español
    df = pd.read_csv('../senae_limpio.csv', encoding='latin1')
    print("¡Archivo senae_limpio.csv cargado exitosamente!")
    
    # Convertir la columna de fecha a formato datetime
    df['FEC_PAGO'] = pd.to_datetime(df['FEC_PAGO'], format='%d/%m/%Y')
    
    # Crear una columna limpia de año-mes en formato string (ej. '2025-01')
    df['Mes'] = df['FEC_PAGO'].dt.to_period('M').astype(str)

    # 2. Agrupación y pivoteo para el Bar Chart Race de Flourish
    # Agrupamos por impuesto y mes, sumamos el valor total pagado y creamos la tabla pivotada
    flourish_pivot = df.pivot_table(
        index='NOM_TRIBUTO',
        columns='Mes',
        values='VALOR_TOTAL_TRIBUTO_PAGADO',
        aggfunc='sum',
        fill_value=0
    ).reset_index()
    
    # Guardamos en UTF-8 para evitar conflictos al subirlo a Flourish
    flourish_pivot.to_csv('flourish_bar_race.csv', index=False, encoding='utf-8')
    print("-> Generado: flourish_bar_race.csv (Listo para Flourish)")

    # 3. Agrupación para el Gráfico de Donas de Datawrapper (Canales de Pago)
    pie_chart_data = df.groupby('CANAL_PAGO')['VALOR_TOTAL_TRIBUTO_PAGADO'].sum().reset_index()
    pie_chart_data.to_csv('datawrapper_canales.csv', index=False, encoding='utf-8')
    print("-> Generado: datawrapper_canales.csv (Listo para Donas en Datawrapper)")

    # 4. Agrupación para el Mapa/Barras de Datawrapper (Recaudación por Distrito)

    # Diccionario para traducir los Distritos SENAE a Provincias de Ecuador
    mapeo_provincias = {
        '019-GUAYAQUIL - AEREO': 'Guayas',
        '028-GUAYAQUIL - MARITIMO': 'Guayas',
        '136-GERENCIA GENERAL': 'Guayas', # La sede central está en Guayaquil
        '055-QUITO': 'Pichincha',
        '037-MANTA': 'Manabi',
        '046-ESMERALDAS': 'Esmeraldas',
        '064-PUERTO BOLIVAR': 'El Oro',
        '082-HUAQUILLAS': 'El Oro',
        '073-TULCAN': 'Carchi',
        '091-CUENCA': 'Azuay',
        '109-LOJA - MACARA': 'Loja',
        '127-LATACUNGA': 'Cotopaxi',
        '145-CEBAF SAN MIGUEL': 'Sucumbios'
    }

    df['Provincia'] = df['NOM_DISTRITO'].map(mapeo_provincias)
    
    # Agrupamos por la nueva columna 'Provincia'
    map_data = df.groupby('Provincia')['VALOR_TOTAL_TRIBUTO_PAGADO'].sum().reset_index()
    map_data.to_csv('datawrapper_mapa_provincias.csv', index=False, encoding='utf-8')
    print("-> Generado: datawrapper_mapa_provincias.csv (Corregido para el mapa de Datawrapper)")

    # 5. Agrupación para el Gráfico de Datawrapper (Fluctuación Mensual)
    # Ya teníamos la columna 'Mes' creada arriba (ej. '2025-01', '2025-02')
    monthly_data = df.groupby('Mes')['VALOR_TOTAL_TRIBUTO_PAGADO'].sum().reset_index()
    
    # Ordenar cronológicamente por si acaso
    monthly_data = monthly_data.sort_values('Mes')
    
    monthly_data.to_csv('datawrapper_meses.csv', index=False, encoding='utf-8')
    print("-> Generado: datawrapper_meses.csv (Listo para gráfico mensual)")

    # 6. Agrupación para Gráfico Multivariable
    
    # 6.1 Datos financieros SOLO en Efectivo
    efectivo_df = df[df['VALOR_TOTAL_TRIBUTO_EN_EFECTIVO'] > 0].groupby('NOM_DISTRITO').agg(
        Cantidad_Tramites=('VALOR_TOTAL_TRIBUTO_EN_EFECTIVO', 'count'), 
        Monto_Recaudado=('VALOR_TOTAL_TRIBUTO_EN_EFECTIVO', 'sum')     
    ).reset_index()
    efectivo_df['Tipo_Pago'] = 'Efectivo'
    # Calculamos el Ticket Promedio (Monto por trámite)
    efectivo_df['Promedio_Por_Tramite'] = efectivo_df['Monto_Recaudado'] / efectivo_df['Cantidad_Tramites']

    # 6.2 Datos financieros SOLO en Notas de Crédito
    nc_df = df[df['VALOR_TOTAL_TRIBUTO_EN_NC'] > 0].groupby('NOM_DISTRITO').agg(
        Cantidad_Tramites=('VALOR_TOTAL_TRIBUTO_EN_NC', 'count'),       
        Monto_Recaudado=('VALOR_TOTAL_TRIBUTO_EN_NC', 'sum')           
    ).reset_index()
    nc_df['Tipo_Pago'] = 'Notas_de_Credito'
    # Calculamos el Ticket Promedio (Monto por trámite)
    nc_df['Promedio_Por_Tramite'] = nc_df['Monto_Recaudado'] / nc_df['Cantidad_Tramites']

    # 6.3 Unir las tablas
    bubble_data_pro = pd.concat([efectivo_df, nc_df])

    # Ordenamos por el promedio para que las burbujas grandes vayan al fondo
    bubble_data_pro = bubble_data_pro.sort_values(by='Promedio_Por_Tramite', ascending=False)

    bubble_data_pro.to_csv('datawrapper_burbujas_pro.csv', index=False, encoding='utf-8')
    print("-> Generado: datawrapper_burbujas_pro.csv (Gráfico financiero avanzado listo)")
    
    print("\n¡Procesamiento completado con éxito!")

except FileNotFoundError:
    print("Error: No se encontró el archivo 'senae_limpio.csv'.")
except Exception as e:
    print(f"Ocurrió un error inesperado: {e}")
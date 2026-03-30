import Papa from 'papaparse'

/**
 * Parse a CSV file and return a dataset object
 */
export function parseCSVFile(file) {
  return new Promise((resolve, reject) => {
    Papa.parse(file, {
      header: true,
      skipEmptyLines: true,
      dynamicTyping: false,
      complete: (results) => {
        const { data, meta } = results
        const headers = meta.fields || []
        const rows = data

        const columnTypes = detectColumnTypes(headers, rows)
        const yearColumns = detectYearColumns(headers)

        resolve({
          id: `${file.name}-${Date.now()}`,
          filename: file.name,
          headers,
          rows,
          columnTypes,
          yearColumns,
          rowCount: rows.length,
        })
      },
      error: (err) => reject(err),
    })
  })
}

/**
 * Detect the type of each column: 'numeric' | 'date' | 'text'
 */
export function detectColumnTypes(headers, rows) {
  const types = {}
  for (const header of headers) {
    const values = rows.map((r) => r[header]).filter((v) => v != null && v !== '')
    if (values.length === 0) {
      types[header] = 'text'
      continue
    }

    const numericCount = values.filter((v) => !isNaN(parseFloat(v)) && isFinite(v)).length
    if (numericCount / values.length > 0.8) {
      types[header] = 'numeric'
      continue
    }

    const dateCount = values.filter((v) => {
      const d = new Date(v)
      return !isNaN(d.getTime()) && v.toString().length >= 6
    }).length
    if (dateCount / values.length > 0.8) {
      types[header] = 'date'
      continue
    }

    types[header] = 'text'
  }
  return types
}

/**
 * Detect columns that are 4-digit years (2015–2030)
 */
export function detectYearColumns(headers) {
  return headers.filter((h) => /^(201[5-9]|202[0-9]|2030)$/.test(h.toString().trim()))
}

/**
 * Compute numeric statistics for a specific column
 */
export function computeNumericStats(rows, column) {
  const values = rows
    .map((r) => parseFloat(r[column]))
    .filter((v) => !isNaN(v))

  if (values.length === 0) return { min: null, max: null, avg: null, sum: null, count: 0 }

  const sum = values.reduce((a, b) => a + b, 0)
  return {
    min: Math.min(...values),
    max: Math.max(...values),
    avg: sum / values.length,
    sum,
    count: values.length,
  }
}

/**
 * Build year-on-year comparison data from datasets that have year columns
 */
export function detectYOYData(datasets) {
  const yoyDatasets = []

  for (const ds of datasets) {
    if (ds.yearColumns.length < 2) continue

    const sortedYears = [...ds.yearColumns].sort()
    // For each row, compute year values
    const seriesData = ds.rows.map((row) => {
      const entry = { _label: Object.values(row)[0] }
      for (const yr of sortedYears) {
        entry[yr] = parseFloat(row[yr]) || 0
      }
      return entry
    })

    // Aggregate sums per year
    const yearSums = {}
    for (const yr of sortedYears) {
      yearSums[yr] = ds.rows.reduce((sum, row) => sum + (parseFloat(row[yr]) || 0), 0)
    }

    // Compute pct changes
    const pctChanges = {}
    for (let i = 1; i < sortedYears.length; i++) {
      const prev = yearSums[sortedYears[i - 1]]
      const curr = yearSums[sortedYears[i]]
      pctChanges[`${sortedYears[i - 1]}→${sortedYears[i]}`] = prev !== 0 ? ((curr - prev) / Math.abs(prev)) * 100 : null
    }

    yoyDatasets.push({
      datasetId: ds.id,
      filename: ds.filename,
      years: sortedYears,
      yearSums,
      pctChanges,
      seriesData: seriesData.slice(0, 20), // limit for chart
    })
  }

  return yoyDatasets
}

/**
 * Aggregate metrics across all datasets
 */
export function aggregateMetrics(datasets) {
  const totalRows = datasets.reduce((sum, ds) => sum + ds.rowCount, 0)
  const totalFiles = datasets.length

  let numericColCount = 0
  let allDates = []

  for (const ds of datasets) {
    for (const [col, type] of Object.entries(ds.columnTypes)) {
      if (type === 'numeric') numericColCount++
      if (type === 'date') {
        const dates = ds.rows
          .map((r) => new Date(r[col]))
          .filter((d) => !isNaN(d.getTime()))
        allDates = allDates.concat(dates)
      }
    }
  }

  let dateRange = null
  if (allDates.length > 0) {
    const sorted = allDates.sort((a, b) => a - b)
    dateRange = {
      min: sorted[0].toLocaleDateString(),
      max: sorted[sorted.length - 1].toLocaleDateString(),
    }
  }

  return { totalRows, totalFiles, numericColCount, dateRange }
}

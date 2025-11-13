function parseQueryString(queryString) {
  const params = new URLSearchParams(queryString)
  return {
    componentPlaceholder: params.get('componentPlaceholder') || 'view'
  }
}

function processAsyncComponentImports(content) {
  // 匹配 import 语句的正则表达式
  const importRegex = /import\s+(\w+)\s+from\s+['"`]([^'"`]+\?[^'"`]*asyncComponent[^'"`]*)['"`]/g

  let match
  let processedContent = content

  while ((match = importRegex.exec(content)) !== null) {
    const [fullMatch, localName, importPath] = match
    const [cleanPath, queryString] = importPath.split('?')

    if (!queryString) continue

    const { componentPlaceholder } = parseQueryString(queryString)

    console.log(`[AsyncComponentsLoader] 移除了查询参数:`, queryString)

    // 移除查询参数
    const newImportStatement = `import ${localName} from '@${cleanPath}'`
    processedContent = processedContent.replace(fullMatch, newImportStatement)
  }

  return {
    content: processedContent
  }
}

module.exports = function asyncComponentsLoader(source) {
  // 只处理匹配 resourceQuery: /vue&type=script/ 的文件
  const resourceQuery = this.resourceQuery || ''

  if (!resourceQuery.includes('vue') || !resourceQuery.includes('type=script')) {
    return source
  }

  try {
    const result = processAsyncComponentImports(source)

    return result.content
  } catch (error) {
    console.error('[AsyncComponentsLoader] 处理出错:', error)
    return source
  }
}

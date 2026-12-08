// Lists link annotations per page: [[page, url], ...]
import PDFKit
import Foundation
let d = PDFDocument(url: URL(fileURLWithPath: CommandLine.arguments[1]))!
var out: [[Any]] = []
for i in 0..<d.pageCount {
  for a in d.page(at: i)!.annotations { if let u = a.url { out.append([i + 1, u.absoluteString]) } }
}
print(String(data: try! JSONSerialization.data(withJSONObject: out), encoding: .utf8)!)

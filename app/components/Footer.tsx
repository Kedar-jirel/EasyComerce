export default function Footer() {
  return (
    <footer className="bg-gray-100 text-gray-600 py-8">
      <div className="container mx-auto px-4">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          <div>
            <h3 className="font-semibold mb-4">Customer Service</h3>
            <ul className="space-y-2">
              <li><a href="#" className="hover:text-gray-900">Help Center</a></li>
              <li><a href="#" className="hover:text-gray-900">Contact Us</a></li>
              <li><a href="#" className="hover:text-gray-900">Report Abuse</a></li>
              <li><a href="#" className="hover:text-gray-900">Submit a Dispute</a></li>
            </ul>
          </div>
          <div>
            <h3 className="font-semibold mb-4">About Us</h3>
            <ul className="space-y-2">
              <li><a href="#" className="hover:text-gray-900">About Alibaba.com</a></li>
              <li><a href="#" className="hover:text-gray-900">About Alibaba Group</a></li>
              <li><a href="#" className="hover:text-gray-900">Sitemap</a></li>
            </ul>
          </div>
          <div>
            <h3 className="font-semibold mb-4">Source on Alibaba.com</h3>
            <ul className="space-y-2">
              <li><a href="#" className="hover:text-gray-900">Resources</a></li>
              <li><a href="#" className="hover:text-gray-900">All Categories</a></li>
              <li><a href="#" className="hover:text-gray-900">Request for Quotation</a></li>
            </ul>
          </div>
          <div>
            <h3 className="font-semibold mb-4">Trade Services</h3>
            <ul className="space-y-2">
              <li><a href="#" className="hover:text-gray-900">Trade Assurance</a></li>
              <li><a href="#" className="hover:text-gray-900">Business Identity</a></li>
              <li><a href="#" className="hover:text-gray-900">Logistics Service</a></li>
              <li><a href="#" className="hover:text-gray-900">Production Monitoring</a></li>
            </ul>
          </div>
        </div>
        <div className="mt-8 text-center">
          <p>&copy; 1999-2023 Alibaba.com. All rights reserved.</p>
        </div>
      </div>
    </footer>
  )
}


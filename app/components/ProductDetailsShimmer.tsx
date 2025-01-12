import Shimmer from './Shimmer'

export default function ProductDetailsShimmer() {
  return (
    <div className="container mx-auto px-4 py-8">
      <div className="mb-4 rounded-[6px]">
        <Shimmer className="w-40 h-6" />
      </div>
      <div className="grid md:grid-cols-2 gap-8 mb-8">
        <div>
          <Shimmer className="w-full aspect-square rounded-[4px] mb-4" />
          <Shimmer className="w-full h-64 rounded-[4px]" />
        </div>
        <div>
          <Shimmer className="w-3/4 h-8 mb-4 rounded-[4px]" />
          <div className="flex items-center mb-4 rounded-[4px]">
            <Shimmer className="w-24 h-6 mr-2" />
          </div>
          <Shimmer className="w-1/4 h-6 mb-4 rounded-[4px]" />
          <Shimmer className="w-full h-24 mb-4 rounded-[4px]" />
          <Shimmer className="w-1/2 h-6 mb-6 rounded-[4px]" />
          <div className="flex items-center mb-6 rounded-[4px]">
            <Shimmer className="w-20 h-8 mr-4" />
            <Shimmer className="w-20 h-8" />
          </div>
          <Shimmer className="w-48 h-12 mb-6 rounded-[4px]" />
          <div className="space-y-4">
            <div className="flex items-center rounded-[4px]">
              <Shimmer className="w-6 h-6 mr-2" />
              <Shimmer className="w-32 h-6" />
            </div>
            <div className="flex items-center rounded-[4px]">
              <Shimmer className="w-6 h-6 mr-2" />
              <Shimmer className="w-40 h-6" />
            </div>
          </div>
        </div>
      </div>
      <div className="mb-8">
        <Shimmer className="w-48 h-8 mb-4" />
        <div className="flex overflow-x-auto space-x-4 pb-4">
          {[...Array(4)].map((_, index) => (
            <div key={index} className="flex-none w-48 sm:w-56 md:w-64">
              <Shimmer className="w-full aspect-square rounded-lg mb-2" />
              <Shimmer className="w-3/4 h-4 mb-1" />
              <Shimmer className="w-1/2 h-4 mb-1" />
              <div className="flex items-center">
                <Shimmer className="w-4 h-4 mr-1" />
                <Shimmer className="w-12 h-4" />
              </div>
            </div>
          ))}
        </div>
      </div>
      <div>
        <Shimmer className="w-48 h-8 mb-4" />
        <div className="space-y-4">
          {[...Array(3)].map((_, index) => (
            <div key={index} className="border-b pb-4 rounded-[6px]">
              <div className="flex items-center mb-2 rounded-[4px]">
                <Shimmer className="w-10 h-10 rounded-full mr-2" />
                <div>
                  <Shimmer className="w-32 h-4 mb-1 rounded-[4px]" />
                  <Shimmer className="w-24 h-3 rounded-[4px]"  />
                </div>
              </div>
              <Shimmer className="w-full h-16 rounded-[4px]" />
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}


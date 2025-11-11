const Title = ({subtitle, title}) => {
  return (
    <div className="text-center">
        <p className="mt-17 mb-2 mx-0 text-center text-[#212ea0] text-sm font-semibold uppercase">{subtitle}</p>
        <h2 className="mb-8 text-3xl text-[#000f38] capitalize">{title}</h2>
    </div>
  )
}
export default Title
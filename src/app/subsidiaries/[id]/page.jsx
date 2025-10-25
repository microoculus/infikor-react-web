import SubsidiariesDetailViewPage from './index'

const page = async ({ params }) => {
  const param = await params;
  return (
    <>
      <SubsidiariesDetailViewPage param={param}/>
    </>
  );
};

export default page;

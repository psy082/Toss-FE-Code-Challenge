import { Button } from '@/components/ui/button';
import { useDeveloperFormModal } from '@/features/developer/useDeveloperFormModal';

const ModalFormPage = () => {
  const { openDeveloperFormModal } = useDeveloperFormModal();

  const handleOpenModal = async () => {
    const result = await openDeveloperFormModal();
    if (result) {
      console.log('개발자 정보:', result);
      alert(`안녕하세요, ${result.name}님! 이메일: ${result.email}`);
    } else {
      console.log('모달이 취소되었습니다');
    }
  };

  return (
    <div className='min-h-screen flex items-center justify-center bg-gray-50'>
      <div className='text-center space-y-4'>
        <Button
          className='bg-[rgba(20,81,249,1)] hover:bg-[rgba(20,81,249,0.8)]'
          onClick={handleOpenModal}
        >
          🚀 신청 폼 작성하기
        </Button>
      </div>
    </div>
  );
};

export default ModalFormPage;

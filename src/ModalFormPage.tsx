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

  // 임시로 긴 텍스트 추가하여 스크롤 테스트
  const longText = Array(500).fill('긴 텍스트 내용입니다. ').join('');

  return (
    <div className='min-h-screen flex items-center justify-center bg-gray-50'>
      <div className='text-center space-y-4'>
        <div className='max-w-2xl mx-auto p-4 bg-white rounded-lg shadow'>
          <h1 className='text-2xl font-bold mb-4'>
            접근성 친화적 모달 폼 데모
          </h1>
          <p className='text-gray-600 mb-6'>
            이 페이지는 모달 뒤의 배경 스크롤을 테스트하기 위한 긴 내용을
            포함합니다.
          </p>
          <p className='text-sm text-gray-500 mb-8'>{longText}</p>
          <Button
            className='bg-[rgba(20,81,249,1)] hover:bg-[rgba(20,81,249,0.8)]'
            onClick={handleOpenModal}
          >
            🚀 신청 폼 작성하기
          </Button>
        </div>
      </div>
    </div>
  );
};

export default ModalFormPage;

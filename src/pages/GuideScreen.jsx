import React from 'react';

const GuideScreen = () => {
  // 1. 初回パスワード設定手順
  const passwordSteps = [
    {
      step: 'STEP 01',
      title: 'TOP画面から「会員ログイン」をクリック',
      description:
        'ホームページ（TOP画面）の右上メニューにある「会員ログイン」ボタンをクリックして、ログイン画面へ進みます。',
      note: '※スマートフォンでご覧の場合は、右上のメニューアイコン（三本線）をタップすると「会員ログイン」が表示されます。',
      image: '/images/guide/step1.png',
      alt: 'TOP画面の会員ログインボタン'
    },
    {
      step: 'STEP 02',
      title: '「パスワードをお忘れの方・初回パスワード設定はこちら」をクリック',
      description:
        '会員限定ログイン画面が表示されます。初めてログインされる方は、赤い「ログインする」ボタンの下にある「パスワードをお忘れの方・初回パスワード設定はこちら」のリンクをクリックしてください。',
      note: '※初回ログイン時はパスワードが未設定の状態ですので、必ずこちらから設定を行ってください。',
      image: '/images/guide/step2.png',
      alt: 'ログイン画面の初回パスワード設定リンク'
    },
    {
      step: 'STEP 03',
      title: 'ご登録のメールアドレスを入力して「設定メールを送信」をクリック',
      description:
        'パスワード設定・再設定画面が開きます。JWI（JAPAN WELLNESS INNOVATION）にご登録いただいているメールアドレスを入力し、「設定メールを送信」ボタンをクリックしてください。',
      note: '※受講申込時と異なるメールアドレスを入力すると認証メールが届きませんのでご注意ください。',
      image: '/images/guide/step3.png',
      alt: 'メールアドレス入力と設定メール送信画面'
    },
    {
      step: 'STEP 04',
      title: '届いたメール内の「パスワード設定画面に移動する」をクリック',
      description:
        '入力したメールアドレス宛に「PET EMERGENCY EDUCATION」から案内メールが届きます。メール本文内の黒いボタン「パスワード設定画面に移動する」をクリックしてください。',
      note: '※メールが見当たらない場合は、迷惑メールフォルダをご確認ください。また、リンクの有効期限は送信から60分ですので、お早めにお手続きください。',
      image: '/images/guide/step4.png',
      alt: '案内メールのパスワード設定ボタン'
    },
    {
      step: 'STEP 05',
      title: 'ご希望のパスワードを2回入力し「パスワードを保存」で完了',
      description:
        'パスワード設定画面が開きます。対象アカウント（メールアドレス）に間違いがないか確認したうえで、「新しいパスワード」と「新しいパスワード（確認用）」の2箇所に同じパスワードを入力し、「パスワードを保存」ボタンをクリックしてください。',
      note: '※設定完了後、そのままログイン画面から登録したメールアドレスとパスワードでログインが可能になります。',
      image: '/images/guide/step5.png',
      alt: '新しいパスワードの入力と保存画面'
    }
  ];

  // 2. ログイン・修了証発行手順
  const certificateSteps = [
    {
      step: 'STEP 01',
      title: 'TOP画面から「会員ログイン」をクリック',
      description:
        'ホームページ（TOP画面）の右上メニューにある「会員ログイン」ボタンをクリックして、ログイン画面へ進みます。',
      note: null,
      image: '/images/guide/cert_step1.png', // 👈 画像の配置パスに合わせて調整してください（step1.pngと同じ画像でOK）
      alt: 'TOP画面の会員ログインボタン'
    },
    {
      step: 'STEP 02',
      title: 'メールアドレスとパスワードを入力して「ログインする」をクリック',
      description:
        '会員限定ログイン画面にて、ご登録の「メールアドレス」と設定済みの「パスワード」を入力し、赤い「ログインする」ボタンをクリックしてください。',
      note: '※パスワードが未設定の場合や忘れてしまった場合は、ボタン下のリンクから設定・再設定を行ってください。',
      image: '/images/guide/cert_step2.png', // 👈 step2.pngと同じ画像でOK
      alt: '会員限定ログイン画面'
    },
    {
      step: 'STEP 03',
      title: '画面右上の「マイページ」をクリック',
      description:
        'ログインが完了するとTOP画面に戻り、右上メニューの表示が「会員ログイン」から「マイページ」に切り替わります。「マイページ」をクリックして会員専用画面へ移動してください。',
      note: null,
      image: '/images/guide/cert_step3.png',
      alt: 'ログイン後のヘッダー「マイページ」ボタン'
    },
    {
      step: 'STEP 04',
      title: '「修了証PDFダウンロード」ボタンからPDFをダウンロード',
      description:
        'マイページ左上の「取得済みライセンス・修了証発行」欄に、取得済みのコース名と認定日が表示されます。右横にあるオレンジ色の「修了証PDFダウンロード」ボタンをクリックすると、修了証（PDFデータ）がダウンロードされます。',
      note: '※ダウンロードしたPDFデータは、スマートフォンやパソコンに保存してご確認いただけるほか、ご自宅やコンビニ等のプリンターで印刷して保管することも可能です。',
      image: '/images/guide/cert_step4.png',
      alt: 'マイページの修了証PDFダウンロードボタン'
    }
  ];

  // ステップカード描画用の共通コンポーネント
  const renderStepCard = (item, index) => (
    <div
      key={index}
      className="bg-white rounded-2xl shadow-sm border border-gray-200 overflow-hidden"
    >
      {/* ステップ見出し */}
      <div className="bg-zinc-900 text-white px-6 py-4 flex items-center gap-3">
        <span className="bg-red-600 text-white text-xs font-black px-3 py-1 rounded-md tracking-wider shrink-0">
          {item.step}
        </span>
        <h3 className="text-base sm:text-lg font-bold leading-snug">
          {item.title}
        </h3>
      </div>

      {/* 本文・画像エリア */}
      <div className="p-6 sm:p-8">
        <p className="text-zinc-700 text-sm sm:text-base leading-relaxed mb-4">
          {item.description}
        </p>

        {item.note && (
          <div className="bg-amber-50 border-l-4 border-amber-400 p-3.5 rounded-r-lg mb-6">
            <p className="text-xs sm:text-sm text-amber-900 leading-relaxed">
              {item.note}
            </p>
          </div>
        )}

        {/* スクリーンショット表示枠 */}
        <div className="bg-zinc-100 rounded-xl p-2 sm:p-4 border border-zinc-200 flex justify-center">
          <img
            src={item.image}
            alt={item.alt}
            className="max-h-[420px] w-auto object-contain rounded-lg shadow-sm"
          />
        </div>
      </div>
    </div>
  );

  return (
    <div className="min-h-screen bg-gray-50 py-12 px-4 sm:px-6 lg:px-8">
      <div className="max-w-4xl mx-auto">
        
        {/* ページヘッダー */}
        <div className="text-center mb-10">
          <span className="inline-block bg-red-100 text-red-700 text-xs font-bold px-3.5 py-1.5 rounded-full mb-3 tracking-wider">
            USER GUIDE
          </span>
          <h1 className="text-2xl sm:text-4xl font-black text-zinc-900 tracking-tight mb-4">
            会員ページ ご利用ガイド
          </h1>
          <p className="text-zinc-600 text-sm sm:text-base max-w-2xl mx-auto leading-relaxed">
            初回ログイン時のパスワード設定方法と、マイページからの修了証（PDF）発行手順をご案内いたします。
          </p>
        </div>

        {/* ページ内ジャンプ目次 */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mb-14">
          <a
            href="#password-setup"
            className="bg-white hover:bg-red-50/50 border border-gray-200 hover:border-red-300 rounded-xl p-4 flex items-center justify-between shadow-sm transition-all group"
          >
            <div>
              <span className="text-[11px] font-bold text-red-600 block">初めてご利用の方</span>
              <span className="text-sm sm:text-base font-bold text-zinc-900">1. 初回パスワード設定手順</span>
            </div>
            <span className="text-red-600 font-bold group-hover:translate-y-0.5 transition-transform">↓</span>
          </a>

          <a
            href="#certificate-guide"
            className="bg-white hover:bg-red-50/50 border border-gray-200 hover:border-red-300 rounded-xl p-4 flex items-center justify-between shadow-sm transition-all group"
          >
            <div>
              <span className="text-[11px] font-bold text-red-600 block">パスワード設定済みの方</span>
              <span className="text-sm sm:text-base font-bold text-zinc-900">2. ログイン・修了証発行手順</span>
            </div>
            <span className="text-red-600 font-bold group-hover:translate-y-0.5 transition-transform">↓</span>
          </a>
        </div>

        {/* ====================================================
            セクション1：初回パスワード設定手順
           ==================================================== */}
        <section id="password-setup" className="mb-20 scroll-mt-24">
          <div className="flex items-center space-x-3 mb-8 border-b-2 border-zinc-200 pb-4">
            <span className="w-2 h-8 bg-red-600 rounded-sm"></span>
            <h2 className="text-xl sm:text-2xl font-black text-zinc-900">
              1. 初回パスワード設定手順
            </h2>
          </div>

          <div className="space-y-8">
            {passwordSteps.map((item, index) => renderStepCard(item, index))}
          </div>
        </section>

        {/* ====================================================
            セクション2：ログイン〜修了証発行手順
           ==================================================== */}
        <section id="certificate-guide" className="scroll-mt-24">
          <div className="flex items-center space-x-3 mb-8 border-b-2 border-zinc-200 pb-4">
            <span className="w-2 h-8 bg-red-600 rounded-sm"></span>
            <h2 className="text-xl sm:text-2xl font-black text-zinc-900">
              2. ログイン・修了証発行手順
            </h2>
          </div>

          <div className="space-y-8">
            {certificateSteps.map((item, index) => renderStepCard(item, index))}
          </div>
        </section>

      </div>
    </div>
  );
};

export default GuideScreen;
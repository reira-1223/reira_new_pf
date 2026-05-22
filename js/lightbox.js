// 作品データ
const worksData = {
    cafe: {
        title: '西神田Cafe Website',
        category: 'Web Design',
        image: 'images/work1-full.jpg',
        description: '架空のカフェのWebサイトデザイン。温かみのある雰囲気と使いやすさを両立させ、訪れたくなるサイトを目指しました。レスポンシブデザインで、スマホからPCまで快適に閲覧できます。',
        tech: ['HTML', 'CSS', 'Responsive Design']
    },
    poster: {
        title: 'Music Event Poster',
        category: 'Graphic Design',
        image: 'images/work2-full.jpg',
        description: '音楽イベントのポスターデザイン。ライブの熱気と躍動感を表現するため、大胆な配色とダイナミックなレイアウトを採用しました。',
        tech: ['Adobe Photoshop', 'Adobe Illustrator']
    },
    app: {
        title: 'Travel App UI',
        category: 'UI Design',
        image: 'images/work3-full.jpg',
        description: '旅行アプリのUIデザイン。直感的な操作性と視覚的な美しさを重視し、旅行の計画が楽しくなるインターフェースを設計しました。',
        tech: ['Figma', 'UI/UX Design', 'Prototyping']
    },
    logo: {
        title: 'Brand Logo Design',
        category: 'Branding',
        image: 'images/work4-full.jpg',
        description: 'オーガニックコスメブランドのロゴデザイン。自然素材へのこだわりと洗練されたイメージを、シンプルで印象的なデザインで表現しました。',
        tech: ['Adobe Illustrator', 'Branding']
    },
    banner: {
        title: 'Web Banner Series',
        category: 'Web Design',
        image: 'images/work5-full.jpg',
        description: 'ECサイト向けバナー広告のシリーズデザイン。統一感を保ちながらも、それぞれの商品の魅力が伝わるビジュアルを制作しました。',
        tech: ['Adobe Photoshop', 'Web Banner']
    },
    package: {
        title: 'Product Package',
        category: 'Package Design',
        image: 'images/work6-full.jpg',
        description: 'お茶のパッケージデザイン。日本の伝統と現代的なデザインを融合させ、若い世代にも手に取ってもらえるパッケージを目指しました。',
        tech: ['Adobe Illustrator', '3D Mockup']
    }
};

// 現在表示中の作品
let currentWork = null;
let workKeys = Object.keys(worksData);

// ページ読み込み時の初期化
document.addEventListener('DOMContentLoaded', function() {
    const lightbox = document.getElementById('lightbox');
    const lightboxClose = document.querySelector('.lightbox-close');
    const workItems = document.querySelectorAll('.work-item');
    const prevBtn = document.querySelector('.lightbox-prev');
    const nextBtn = document.querySelector('.lightbox-next');
    
    // 各作品にクリックイベントを設定
    workItems.forEach(item => {
        item.addEventListener('click', function() {
            const workId = this.getAttribute('data-work');
            openLightbox(workId);
        });
    });
    
    // 閉じるボタン
    lightboxClose.addEventListener('click', closeLightbox);
    
    // 背景クリックで閉じる
    lightbox.addEventListener('click', function(e) {
        if (e.target === lightbox) {
            closeLightbox();
        }
    });
    
    // ESCキーで閉じる
    document.addEventListener('keydown', function(e) {
        if (e.key === 'Escape' && lightbox.classList.contains('active')) {
            closeLightbox();
        }
        // 矢印キーでナビゲーション
        if (lightbox.classList.contains('active')) {
            if (e.key === 'ArrowLeft') {
                navigateWork('prev');
            } else if (e.key === 'ArrowRight') {
                navigateWork('next');
            }
        }
    });
    
    // 前へ・次へボタン
    prevBtn.addEventListener('click', function() {
        navigateWork('prev');
    });
    
    nextBtn.addEventListener('click', function() {
        navigateWork('next');
    });
});

// ライトボックスを開く
function openLightbox(workId) {
    const work = worksData[workId];
    const lightbox = document.getElementById('lightbox');
    
    currentWork = workId;
    
    // 画像と情報を設定
    document.getElementById('lightbox-img').src = work.image;
    document.getElementById('lightbox-img').alt = work.title;
    document.getElementById('lightbox-title').textContent = work.title;
    document.getElementById('lightbox-category').textContent = work.category;
    document.getElementById('lightbox-description').textContent = work.description;
    
    // 技術タグを設定
    const techContainer = document.getElementById('lightbox-tech');
    techContainer.innerHTML = '';
    work.tech.forEach(tech => {
        const tag = document.createElement('span');
        tag.className = 'tech-tag';
        tag.textContent = tech;
        techContainer.appendChild(tag);
    });
    
    // ライトボックスを表示
    lightbox.classList.add('active');
    document.body.style.overflow = 'hidden'; // スクロール無効化
}

// ライトボックスを閉じる
function closeLightbox() {
    const lightbox = document.getElementById('lightbox');
    lightbox.classList.remove('active');
    document.body.style.overflow = ''; // スクロール有効化
    currentWork = null;
}

// 前後の作品へ移動
function navigateWork(direction) {
    if (!currentWork) return;
    
    const currentIndex = workKeys.indexOf(currentWork);
    let newIndex;
    
    if (direction === 'prev') {
        newIndex = currentIndex - 1;
        if (newIndex < 0) newIndex = workKeys.length - 1; // 最後に戻る
    } else {
        newIndex = currentIndex + 1;
        if (newIndex >= workKeys.length) newIndex = 0; // 最初に戻る
    }
    
    openLightbox(workKeys[newIndex]);
}

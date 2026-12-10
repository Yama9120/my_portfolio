export type ProjectCategory = 'service' | 'game' | 'design' | 'other';

export type ProjectTeam = 'solo' | 'team';

export type ProjectArticle = {
    title: string;
    url: string;
};

export type Project = {
    id: number;
    slug: string; // 詳細ページのURL（/projects/<slug>）
    category: ProjectCategory;
    title: string;
    description: string;
    detailedDescription: string;
    featured?: boolean; // trueにするとトップで大きく表示される
    status?: string; // 「開発中」などの状態ラベル
    badge?: string; // 「優勝」などの実績ラベル
    team?: ProjectTeam; // 個人開発かチーム開発か。分からないものは書かない
    imageUrl?: string; // メイン画像
    thumbnailText?: string; // 画像がないとき、一覧のサムネイル枠に出す短い言葉（\n で改行）
    images?: string[]; // 追加の画像。2枚以上あると自動で切り替わる
    video?: string; // ループ再生する動画（例: "/videos/xxx.mp4"）。あれば画像より優先される
    technologies: string[];
    githubUrl?: string;
    serviceUrl?: string;
    videoUrl?: string; // YouTubeのURL。詳細ページに埋め込まれる
    articles?: ProjectArticle[];
};

/** メイン画像 + 追加画像をまとめて返す */
export function getProjectImages(project: Project): string[] {
    return [...(project.imageUrl ? [project.imageUrl] : []), ...(project.images ?? [])];
}

export function getProjectBySlug(slug: string): Project | undefined {
    return projects.find((project) => project.slug === slug);
}

export const projects: Project[] = [
    {
        id: 1,
        slug: "librarin",
        featured: true,
        team: "solo",
        category: "service",
        title: "らいぶらりん",
        description: "複数APIを使用して作成した図書館蔵書検索サービス",
        detailedDescription: [
            "初めて自らの手で開発したサービスです。",
            "サービスを構成するAPIとしては、",
            "・楽天ブックスAPI",
            "・図書館API「カーリル」",
            "・GoogleマップAPI",
            "です。その他にもFirebaseを用いてログイン機能の実装を行いました。サーバの構築にNginx、デプロイを行う部分でDockerを利用しました。",
            "ここで利用した技術は、すべてサービスを作成しながら学びつつ習得しました。",
            "現在はログイン時のみ利用可能な便利機能を随時追加する形で運営しております。"
        ].join('\n'),
        imageUrl: "/images/projects/librarin_top.png",
        technologies: ["Node.js", "JavaScript", "EJS", "CSS", "Firebase", "Docker", "Nginx"],
        serviceUrl: "https://librarin.tgif.hiroshima-u.ac.jp/"
    },
    {
        id: 2,
        slug: "cafeteria-congestion",
        team: "team",
        featured: true,
        category: "service",
        title: "食堂混雑状況可視化サービス",
        description: "大学の食堂のリアルタイム混雑状況をスマホで確認できるサービス",
        detailedDescription: [
            "初めてチームでの開発を行ったサービスです。",
            "主に担当したのは、フロントエンドの開発です。Figmaでデザインを作成し、Next.jsを使用して開発を行いました。MUIを使用することで、効率的にリッチなUIを実装することができました。",
            "混雑状況の取得に関しては、別チームのIoTチームがBLEを用いて測定しており、そのデータをGoを用いてフロントに送信して連携しています。",
            "現在は、IoTチームは精度の向上・設置箇所の拡大を行っており、私たちのチームは、追加の機能を実装するために、GoでAPIの作成を行い、フロントを実装しております。"
        ].join('\n'),
        imageUrl: "/images/projects/cafeteria_poster.png",
        technologies: ["Figma", "Next.js", "TypeScript", "MUI", "Go"],
        serviceUrl: "https://prd-tgo-i-app.tgif.hiroshima-u.ac.jp/ja/cafeteria/congestion"
    },
    {
        id: 3,
        slug: "matsuri",
        team: "team",
        category: "service",
        title: "祭情報一括閲覧サービス",
        description: "大学祭など弊学の祭り情報を一括で閲覧できるサービス",
        detailedDescription: [
            "大学祭など弊学の祭り情報を一括で閲覧できるサービスです。",
            "祭りの出店情報やイベント情報をまとめて表示することで、ユーザーが気になる情報を見つけやすくなっています。",
            "また、広大なキャンパス内のどこでどのイベントが行われているかを地図上に表示する機能もあり、ユーザーが効率的に祭りを楽しむことができるようになっています。",
            "次回以降の祭りでは、AIチャットボットによるイベントのおすすめ機能や、デジタルスタンプラリー機能などの追加を検討しています。",
            "※期間限定で公開しているサービスのため、現在はアクセスできません。",
        ].join('\n'),
        imageUrl: "/images/projects/matsuri_top.png",
        technologies: ["Next.js", "TypeScript", "Figma", "Maplibre"],
    },
    {
        id: 6,
        slug: "v-tunes",
        team: "solo",
        category: "service",
        title: "V-Tunes♪",
        description: "VTuberの歌ってみた動画をまとめたサイト",
        detailedDescription: [
            "VTuberの歌ってみた動画をまとめたサイトです。",
            "歌を通して様々なVTuberの魅力を知ってもらうことを目的として作成しました。",
            "アルバイトでの経験を活かして、Next.js、TypeScript、Shadcn UIを使用して作成しました。",
            "データベースにはSupabaseを使用し、動画情報はYouTube Data API、RSSフィードを用いて取得しています。",
        ].join('\n'),
        imageUrl: "/images/projects/vtunes_top.png",
        technologies: ["Next.js", "TypeScript", "Shadcn UI", "Supabase", "Vercel"],
        serviceUrl: "https://v-tunes.vercel.app/"
    },
    {
        id: 5,
        slug: "madtown-streaming-list",
        team: "solo",
        category: "service",
        title: "MADTOWN Streaming List",
        description: "リアルタイムのMADTOWNの配信をまとめたサイト",
        detailedDescription: [
            "期間限定でStreamerやVTuberが大人数集まり、ゲーム内でロールプレイを行いながら配信を行うイベントの一つ、「MADTOWN」のリアルタイムの配信をまとめたサイトです。",
            "百人以上の参加者がいるイベントで、全ての配信を追うことは大変ですが、このサイトを利用することで、リアルタイムで気になる配信にアクセスすることができます。",
            "配信人数の推移をグラフで表示する機能もあり、イベントの盛り上がりを視覚的に感じることができるようになっています。",
            "※期間限定で公開しているサービスのため、現在はアクセスできません。",
        ].join('\n'),
        imageUrl: "/images/projects/madtown_top.jpg",
        technologies: ["Next.js", "TypeScript", "Vercel"],
    },
    {
        id: 4,
        slug: "youtube-chat-popup",
        team: "solo",
        category: "service",
        title: "YouTubeチャット拡張機能",
        description: "YouTubeのチャット欄を好みの位置に表示するChrome拡張機能",
        detailedDescription: [
            "YouTubeのチャット欄を好みの位置に表示するChrome拡張機能です。",
            "YouTubeのチャット欄は、通常全画面表示ではない場合に右側や下側に表示されますが、この拡張機能を使用することで、全画面表示時に、四隅の何処か・ポップアップとして表示することができます。",
            "この拡張機能を作成することで、Chrome拡張機能の作り方を学びました。",
            "また、この拡張機能を作成することで、不便だと感じる部分を自分で解決することができるということを学びました。"
        ].join('\n'),
        imageUrl: "/images/projects/youtube_chat.jpg",
        technologies: ["TypeScript"],
        githubUrl: "https://github.com/Yama9120/youtube-chat-popup",
    },
    {
        id: 7,
        slug: "portfolio",
        team: "solo",
        category: "service",
        title: "ポートフォリオサイト",
        description: "Next.js、TypeScript、Tailwind CSSを使用して作成した現在表示されているポートフォリオサイト",
        detailedDescription: [
            "現在表示されているこのポートフォリオサイトです。",
            "Figmaでデザインの大枠を決め、Next.js、TypeScript、Tailwind CSSを使用して実装しました。",
            "GitHubでmainブランチにpushされた際に自動でデプロイを行うように設定しています。",
            "また、このサイトでは、今までの開発の知識を活かし、効率的な開発を心がけております。具体的には、技術スタックやプロジェクトの詳細を表示するためのコンポーネントを作成し、再利用することで、効率的にコンテンツを追加できるようにしています。"
        ].join('\n'),
        imageUrl: "/images/projects/portfolio_site.jpg",
        technologies: ["Figma", "Next.js", "TypeScript", "Tailwind CSS", "Vercel"],
        serviceUrl: "https://my-portfolio-weld-delta-74.vercel.app/"
    },
    {
        id: 10,
        slug: "just-leave-bed",
        team: "solo",
        featured: true,
        status: "開発中",
        category: "game",
        title: "Just Leave Bed",
        description: "Unreal Engine 5とC++で個人開発している、2Dミニゲーム兼3Dアクションゲーム",
        detailedDescription: [
            "Unreal Engine 5とC++で個人開発している2Dミニゲーム兼3Dアクションゲームです。現在も開発を続けています。",
            "朝のあるある、をコンセプトに様々なギミックを攻略し、家・外・学校の3つのステージを進みます。",
            "特に力を入れているのは、キャラクター挙動の細かい手触りです。Unreal Engine標準の挙動をベースに、違和感のある部分の原因を自分で調べて直しています。",
            "・坂道でFoot IKがカクつく問題を直しました（修正前後の動画つきでQiitaに公開）。",
            "・しゃがみに連動するカメラの動きを滑らかにしました（修正前後の動画つきでQiitaに公開）。",
            "・段差でカメラとキャラクターが跳ねる問題は、1フレームの瞬間移動だけを打ち消して補間する処理を自作して解消しました。",
            "設計では、C++で仕組みとルールを作り、Blueprintで数値・見た目・配置を決める、という役割分担を意識しました。デザイナーも手を入れられる構成を目指しています。",
            "・「プレイヤーが範囲に入ったら反応する」土台のクラスから、ドア・アイテム・チェックポイント・ギミックを派生させています。新しい場面は、既存の部品をレベルに置いて数値を変えるだけで作れます。",
            "・結果（取れた・当たった・取り逃した）は、受け取り窓口を通してDelegateで通知しています。エフェクトやミス処理を、送る側のコードを変えずに後から足せます。",
            "・ステージはLevel Streamingで区切りごとに非同期で読み込み、通過後に解放しています。",
            "キャラクターの見た目にはVRMモデルを使い、姿勢の転写にはプラグインのVRM4Uを利用しています。",
            "ソースコードと設計の解説はGitHubで公開しています。開発中に得た知見はQiitaの記事にまとめています。",
        ].join('\n'),
        imageUrl: "/images/projects/just_leave_bed.jpg",
        images: [
            "/images/projects/just_leave_bed/title.jpg",
            "/images/projects/just_leave_bed/2d.jpg",
            "/images/projects/just_leave_bed/3d.jpg",
            "/images/projects/just_leave_bed/result.jpg",
        ],
        technologies: ["Unreal Engine 5", "C++", "Blueprint", "VRM4U"],
        githubUrl: "https://github.com/Yama9120/just-leave-bed-source",
        videoUrl: "https://youtu.be/_3o70XOqAl8",
        articles: [
            {
                title: "しゃがみに連動してカメラを滑らかに下げる",
                url: "https://qiita.com/80ryu/items/27aa8c02e4e08dbcb97c",
            },
            {
                title: "サンプルのFoot IKが坂道でカクつくことを防ぐ",
                url: "https://qiita.com/80ryu/items/63de7f5e2acc13535ab6",
            },
        ],
    },
    {
        id: 8,
        slug: "design-works",
        category: "design",
        title: "ポスター・ノベルティ等",
        description: "アルバイト先のノベルティやセミナーのポスター",
        detailedDescription: [
            "不定期でデザイン関連の業務を行っています。",
            "主に使用しているツールはIllustrator、Photoshop、Clip Studio Paintです。ここでのスキルは、開発の際のデザインの部分にも活かされています。",
            "ヒアリングと制作を繰り返し、理想の形を作りあげられるように努力しています。",
        ].join('\n'),
        imageUrl: "/images/projects/tgif_items.jpg",
        technologies: ["Illustrator", "Photoshop", "Clip Studio Paint", "Blender"],
    },
    {
        id: 9,
        slug: "tuning-contest-2024",
        thumbnailText: "チューニング\nコンテスト",
        team: "team",
        badge: "優勝",
        category: "other",
        title: "Tuning the backend Contest 2024 Autumn",
        description: "バックエンドのチューニングコンテストにて優勝",
        detailedDescription: [
            "バックエンドのパフォーマンスチューニングを競うハッカソンに参加し、優勝しました。",
            "このハッカソンでは、与えられたバックエンドシステムのボトルネックを特定・修正し、最も高いスコアを獲得することが求められました。",
            "この時点ではあまり経験がなかったので、他の言語でも通用するアルゴリズムの最適化を担当しました。",
            "この経験を通じて、パフォーマンスチューニングの基本的な考え方やボトルネックの特定方法、実際のシステムでの適用方法を学ぶことができ、以降の開発ではパフォーマンスを意識したコードを書くようになりました。",
        ].join('\n'),
        technologies: ["Rust", "MySQL", "Docker", "NGINX", "Azure"],
        githubUrl: "https://github.com/koukiito/app-foxtrot-HiroshimaUniv-Tuning-2409"
    },
];
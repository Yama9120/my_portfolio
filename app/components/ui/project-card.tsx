'use client';

import { useState, useRef, useCallback } from 'react';
import { 
  Card, 
  CardContent, 
  CardMedia, 
  Typography, 
  Chip, 
  Box,
  Stack,
  Button,
  Dialog,
  DialogTitle,
  DialogContent,
  DialogActions 
} from '@mui/material';
import type { Project } from '@/app/lib/data/projects';
import { useRipple } from './ripple-effect';
import Link from 'next/link';
import LaunchIcon from '@mui/icons-material/Launch';
import GitHubIcon from '@mui/icons-material/GitHub';
import PlayCircleOutlineIcon from '@mui/icons-material/PlayCircleOutline';
import ArticleOutlinedIcon from '@mui/icons-material/ArticleOutlined';
import ArrowBackIosNewIcon from '@mui/icons-material/ArrowBackIosNew';
import ArrowForwardIosIcon from '@mui/icons-material/ArrowForwardIos';
import { IconButton } from '@mui/material';

interface ProjectCardProps {
  project: Project;
}

// 枠線の色バリエーション
const borderColorCycle = [
  'rgba(255, 255, 255, 0)',      // 透明（初期状態）
  'rgba(255, 99, 71, 1)',        // トマト
  'rgba(70, 130, 180, 1)',       // スティールブルー
  'rgba(46, 139, 87, 1)',        // シーグリーン
  'rgba(138, 43, 226, 1)',       // ブルーバイオレット
  'rgba(255, 140, 0, 1)',        // ダークオレンジ
  'rgba(220, 20, 60, 1)',        // クリムゾン
  'rgba(32, 178, 170, 1)',       // ライトシーグリーン
  'rgba(75, 0, 130, 1)',         // インディゴ
  'rgba(255, 20, 147, 1)',       // ディープピンク
  'rgba(0, 128, 128, 1)',        // ティール
  'rgba(218, 165, 32, 1)',       // ゴールデンロッド
];

export default function ProjectCard({ project }: ProjectCardProps) {
  const [open, setOpen] = useState(false);
  const [hoverCount, setHoverCount] = useState(0);
  const [dialogBorderColor, setDialogBorderColor] = useState(''); // ダイアログ用の色を保存

  // 画像スライダー用のステート
  const [imageIndex, setImageIndex] = useState(0);

  // 全ての画像ソースを含む配列を作成する関数
  const getAllImages = () => {
    const baseImages = project.imageUrl ? [project.imageUrl] : [];
    return project.links?.length ? [...baseImages, ...project.links] : baseImages;
  };

  // 前の画像を表示
  const handlePrevImage = () => {
    const images = getAllImages();
    if (images.length === 0) {
      return;
    }
    setImageIndex((prev) => (prev > 0 ? prev - 1 : images.length - 1));
  };

  // 次の画像を表示
  const handleNextImage = () => {
    const images = getAllImages();
    if (images.length === 0) {
      return;
    }
    setImageIndex((prev) => (prev < images.length - 1 ? prev + 1 : 0));
  };

  const dialogImages = getAllImages();

  const currentColorIndex = hoverCount % borderColorCycle.length;
  const borderColor = borderColorCycle[currentColorIndex];
  
  // 波紋効果のコンテキストを使用
  const { triggerRipple } = useRipple();
  
  // タイマーIDを保存するためのref
  const timeoutRef = useRef<NodeJS.Timeout | null>(null);

  const handleClickOpen = () => {
    setDialogBorderColor(borderColor); // 現在の色をダイアログ用に保存
    setOpen(true);
  };

  const handleClose = () => {
    setOpen(false);
  };
  
  const lastHoverTimeRef = useRef<number>(0); // 新しいref を追加

  const handleMouseEnter = useCallback((e: React.MouseEvent<HTMLDivElement>) => {
      const now = Date.now();
      
      // 前回のタイマーがあれば解除
      if (timeoutRef.current) {
        clearTimeout(timeoutRef.current);
        timeoutRef.current = null;
      }
      
      // カード固有のスロットリング (200ms)
      if (now - lastHoverTimeRef.current < 20) {
        // 色の変更だけ行い、波紋は生成しない
        setHoverCount(prev => prev + 1);
        return;
      }
      lastHoverTimeRef.current = now;
      
      // ホバー回数を増やす
      setHoverCount(prev => {
        const newCount = prev + 1;
        const newIndex = newCount % borderColorCycle.length;
        const newColor = borderColorCycle[newIndex];
        
        // 最初の透明色はスキップ
        if (newColor !== 'rgba(255, 255, 255, 0)') {
          try {
            // 現在のマウス位置を使って波紋を作成
            triggerRipple(e.clientX, e.clientY, newColor);
          } catch (error) {
            console.error('Failed to create ripple effect:', error);
          }
        }
        
        return newCount;
      });
      
      // 10秒後にホバー効果をリセットする設定
      timeoutRef.current = setTimeout(() => {
        setHoverCount(0);
      }, 10000); // 10秒後にリセット
  }, [triggerRipple]);

  return (
    <>
      <Card 
        sx={{ 
          height: '100%', 
          display: 'flex', 
          flexDirection: 'column',
          backgroundColor: 'white',
          borderWidth: '3px',
          borderStyle: 'solid',
          borderColor: borderColor,
          borderRadius: '8px',
          transition: 'transform 0.2s ease-in-out, box-shadow 0.2s ease-in-out, border-color 0.5s ease',
          '&:hover': {
            transform: 'scale(1.02)',
            boxShadow: `0 8px 16px ${borderColor === 'rgba(255, 255, 255, 0)' ? 'rgba(0,0,0,0.2)' : borderColor.replace('1)', '0.3)')}`,
          }
        }}
        onMouseEnter={handleMouseEnter}
      >
        {project.imageUrl ? (
          <CardMedia
            component="img"
            height="200"
            image={project.imageUrl}
            alt={project.title}
            sx={{ borderBottom: borderColor !== 'rgba(255, 255, 255, 0)' ? `1px solid ${borderColor}` : 'none' }}
          />
        ) : (
          <Box
            sx={{
              height: 200,
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              p: 2,
              backgroundColor: '#e0e0e0',
              borderBottom: borderColor !== 'rgba(255, 255, 255, 0)' ? `1px solid ${borderColor}` : 'none'
            }}
          >
            <Typography variant="h6" sx={{ color: '#555' }}>
              {project.title}
            </Typography>
          </Box>
        )}
        <CardContent sx={{ flexGrow: 1, display: 'flex', flexDirection: 'column' }}>
          <Typography variant="h6" gutterBottom>
            {project.title}
          </Typography>
          <Typography 
            variant="body2" 
            color="text.secondary" 
            paragraph
            sx={{ flexGrow: 1 }}
          >
            {project.description}
          </Typography>
          <Stack direction="row" spacing={1} flexWrap="wrap" gap={1} sx={{ mb: 2 }}>
            {project.technologies.map((tech) => (
              <Chip key={tech} label={tech} size="small" />
            ))}
          </Stack>
          <Button 
            sx={{ 
              mt: "10px",
              color: borderColor !== 'rgba(255, 255, 255, 0)' ? borderColor : undefined
            }} 
            onClick={handleClickOpen}
          >
            詳細を見る
          </Button>
        </CardContent>
      </Card>

      <Dialog 
        open={open} 
        onClose={handleClose} 
        maxWidth="md"
        fullWidth
        sx={{ zIndex: 20000 }}
      >
        <DialogTitle 
          sx={{ 
            borderBottom: `2px solid ${dialogBorderColor !== 'rgba(255, 255, 255, 0)' ? dialogBorderColor : '#ddd'}`,
            pb: 1
          }}
        >
          {project.title}
        </DialogTitle>
        <DialogContent sx={{ px: 3, pt: 3 }}>
        {/* 大きな画像を表示 */}
        <Box 
          sx={{ 
            width: '100%',
            height: { xs: '200px', sm: '300px', md: '500px' },
            position: 'relative',
            mb: 3,
            mt: 3,
            borderRadius: 1,
            overflow: 'hidden',
            boxShadow: `0 4px 8px ${dialogBorderColor !== 'rgba(255, 255, 255, 0)' ? dialogBorderColor.replace('1)', '0.3)') : 'rgba(0,0,0,0.2)'}`
          }}
        >
          {/* 画像表示 */}
          <Box
            sx={{
              width: '100%',
              height: '100%',
              position: 'relative',
            }}
          >
            {dialogImages.length > 0 ? (
              <>
                <img 
                  src={dialogImages[imageIndex]} 
                  alt={`${project.title} - イメージ ${imageIndex + 1}`}
                  style={{ 
                    width: '100%', 
                    height: '100%', 
                    objectFit: 'cover' 
                  }} 
                />

                {/* 画像が複数ある場合のみ矢印を表示 */}
                {dialogImages.length > 1 && (
                  <>
                    {/* 左矢印 */}
                    <IconButton
                      onClick={handlePrevImage}
                      sx={{
                        position: 'absolute',
                        left: 8,
                        top: '50%',
                        transform: 'translateY(-50%)',
                        backgroundColor: 'rgba(255, 255, 255, 0.6)',
                        '&:hover': {
                          backgroundColor: 'rgba(255, 255, 255, 0.8)',
                        },
                        zIndex: 2,
                      }}
                    >
                      <ArrowBackIosNewIcon />
                    </IconButton>
                    
                    {/* 右矢印 */}
                    <IconButton
                      onClick={handleNextImage}
                      sx={{
                        position: 'absolute',
                        right: 8,
                        top: '50%',
                        transform: 'translateY(-50%)',
                        backgroundColor: 'rgba(255, 255, 255, 0.6)',
                        '&:hover': {
                          backgroundColor: 'rgba(255, 255, 255, 0.8)',
                        },
                        zIndex: 2,
                      }}
                    >
                      <ArrowForwardIosIcon />
                    </IconButton>
                    
                    {/* ページインジケータ */}
                    <Box
                      sx={{
                        position: 'absolute',
                        bottom: 16,
                        left: '50%',
                        transform: 'translateX(-50%)',
                        display: 'flex',
                        gap: 1,
                        zIndex: 2,
                      }}
                    >
                      {dialogImages.map((_, idx) => (
                        <Box
                          key={idx}
                          onClick={() => setImageIndex(idx)}
                          sx={{
                            width: 8,
                            height: 8,
                            borderRadius: '50%',
                            backgroundColor: idx === imageIndex 
                              ? (dialogBorderColor !== 'rgba(255, 255, 255, 0)' ? dialogBorderColor : 'primary.main')
                              : 'rgba(255, 255, 255, 0.5)',
                            cursor: 'pointer',
                            transition: 'all 0.3s ease',
                          }}
                        />
                      ))}
                    </Box>
                  </>
                )}
              </>
            ) : (
              <Box
                sx={{
                  width: '100%',
                  height: '100%',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  p: 3,
                  backgroundColor: '#e0e0e0'
                }}
              >
                <Typography variant="h5" sx={{ color: '#555', textAlign: 'center' }}>
                  {project.title}
                </Typography>
              </Box>
            )}
          </Box>
        </Box>

          {/* プロジェクトリンク */}
          <Box sx={{ mt: 3, mb: 4, display: 'flex', gap: 2, flexWrap: 'wrap' }}>
            {project.serviceUrl && (
              <Link
                href={project.serviceUrl}
                target="_blank" 
                rel="noopener noreferrer"
                style={{ textDecoration: 'none' }}
              >
                <Button 
                  variant="outlined"
                  endIcon={<LaunchIcon />}
                  sx={{ 
                    px: 3,
                    py: 1,
                    fontWeight: 500,
                    textTransform: 'none',
                    borderRadius: 2,
                    borderColor: dialogBorderColor !== 'rgba(255, 255, 255, 0)' ? dialogBorderColor : 'primary.main',
                    color: dialogBorderColor !== 'rgba(255, 255, 255, 0)' ? dialogBorderColor : 'primary.main',
                    transition: 'all 0.2s ease',
                    '&:hover': {
                      backgroundColor: 'rgba(0, 0, 0, 0.04)',
                      borderColor: dialogBorderColor !== 'rgba(255, 255, 255, 0)' ? dialogBorderColor : 'primary.dark',
                      transform: 'translateY(-1px)'
                    }
                  }}
                >
                  サービスを見る
                </Button>
              </Link>
            )}
            
            {/* GitHubボタンも同様に変更 */}
            {project.githubUrl && (
              <Link
                href={project.githubUrl}
                target="_blank" 
                rel="noopener noreferrer"
                style={{ textDecoration: 'none' }}
              >
                <Button 
                  variant="outlined"
                  startIcon={<GitHubIcon />}
                  sx={{ 
                    // borderColorをdialogBorderColorに置き換え
                    borderColor: dialogBorderColor !== 'rgba(255, 255, 255, 0)' ? dialogBorderColor : 'primary.main',
                    color: dialogBorderColor !== 'rgba(255, 255, 255, 0)' ? dialogBorderColor : 'primary.main',
                    // 他のスタイルも同様に
                  }}
                >
                  GitHub
                </Button>
              </Link>
            )}

            {project.videoUrl && (
              <Link
                href={project.videoUrl}
                target="_blank"
                rel="noopener noreferrer"
                style={{ textDecoration: 'none' }}
              >
                <Button
                  variant="outlined"
                  startIcon={<PlayCircleOutlineIcon />}
                  sx={{
                    textTransform: 'none',
                    borderColor: dialogBorderColor !== 'rgba(255, 255, 255, 0)' ? dialogBorderColor : 'primary.main',
                    color: dialogBorderColor !== 'rgba(255, 255, 255, 0)' ? dialogBorderColor : 'primary.main',
                  }}
                >
                  プレイ動画
                </Button>
              </Link>
            )}

            {project.articles?.map((article) => (
              <Link
                href={article.url}
                key={article.url}
                target="_blank"
                rel="noopener noreferrer"
                style={{ textDecoration: 'none' }}
              >
                <Button
                  variant="outlined"
                  startIcon={<ArticleOutlinedIcon />}
                  sx={{
                    textTransform: 'none',
                    borderColor: dialogBorderColor !== 'rgba(255, 255, 255, 0)' ? dialogBorderColor : 'primary.main',
                    color: dialogBorderColor !== 'rgba(255, 255, 255, 0)' ? dialogBorderColor : 'primary.main',
                  }}
                >
                  {article.title}
                </Button>
              </Link>
            ))}
          </Box>

          {/* プロジェクト詳細情報 */}
          <Typography variant="h6" gutterBottom sx={{ mt: 1 }}>
            概要
          </Typography>
          
          <Typography
            variant="body1"
            sx={{
              whiteSpace: 'pre-wrap',
              mb: 3
            }}
          >
            {project.detailedDescription}
          </Typography>
          
          {/* 技術スタック */}
          <Typography variant="h6" gutterBottom sx={{ mt: 2 }}>
            使用技術
          </Typography>
          
          <Stack direction="row" spacing={1} flexWrap="wrap" gap={1} sx={{ mb: 3 }}>
            {project.technologies.map((tech) => (
              <Chip 
                key={tech} 
                label={tech}
                sx={{ 
                  borderColor: borderColor !== 'rgba(255, 255, 255, 0)' ? borderColor : undefined,
                  borderWidth: 1,
                  borderStyle: 'solid',
                }}
              />
            ))}
          </Stack>
          
        </DialogContent>
        <DialogActions sx={{ px: 3, pb: 2 }}>
          <Button 
            onClick={handleClose}
            sx={{ 
              color: dialogBorderColor !== 'rgba(255, 255, 255, 0)' ? dialogBorderColor : undefined 
            }}
          >
            閉じる
          </Button>
        </DialogActions>
      </Dialog>
    </>
  );
}
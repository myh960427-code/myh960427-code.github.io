把你们的歌放进这个文件夹(例如 our-song.mp3),然后打开 src/data/site.ts:

  export const music: Music = {
    src: "/audio/our-song.mp3",
    title: "我们的歌",
  }

保存后顶栏右侧(主题切换旁边)就会出现音乐按钮(点击播放 / 暂停,循环播放,不会自动播放)。
music.src 留空时按钮不会显示,不影响页面其它功能。
建议使用 2–5 MB 以内的 mp3,并确认这首歌可以公开使用(版权与隐私)。

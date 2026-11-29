import type { SkillGroup } from '@/types';

const tool = (name: string, url: string) => ({ name, url });

export const skillGroups: SkillGroup[] = [
  {
    id: 'backend',
    title: 'Backend & Architecture',
    description:
      'PHP is home turf. Frameworks, APIs, data stores, and the architecture underneath it all.',
    skills: [
      tool('PHP 8', 'https://www.php.net/'),
      tool('Laravel', 'https://laravel.com/'),
      tool('Symfony', 'https://symfony.com/'),
      tool('CodeIgniter', 'https://codeigniter.com/'),
      tool('Yii', 'https://www.yiiframework.com/'),
      tool('Slim', 'https://www.slimframework.com/'),
      tool('Laminas', 'https://www.laminas.io/'),
      tool('Livewire', 'https://livewire.laravel.com/'),
      tool('Filament', 'https://filamentphp.com/'),
      tool('Laravel Octane', 'https://laravel.com/docs/octane'),
      tool('Composer', 'https://getcomposer.org/'),
      tool('PHPUnit', 'https://phpunit.de/'),
      tool('REST APIs', 'https://restfulapi.net/'),
      tool('MySQL', 'https://www.mysql.com/'),
      tool('MariaDB', 'https://mariadb.org/'),
      tool('Redis', 'https://redis.io/'),
      tool('Telegram Bots', 'https://core.telegram.org/bots'),
      tool('CRM Architecture', 'https://en.wikipedia.org/wiki/Customer_relationship_management'),
      tool('CMS Development', 'https://en.wikipedia.org/wiki/Content_management_system'),
    ],
  },
  {
    id: 'toolbox',
    title: 'The Wider Toolbox',
    description:
      'Content, deployment, and infrastructure — the things that keep a product alive after launch.',
    skills: [
      tool('WordPress', 'https://wordpress.org/'),
      tool('WooCommerce', 'https://woocommerce.com/'),
      tool('WordPress Plugin Development', 'https://developer.wordpress.org/plugins/'),
      tool('WordPress Theme Development', 'https://developer.wordpress.org/themes/'),
      tool('Technical SEO', 'https://developers.google.com/search/docs/essentials'),
      tool('Content Strategy', 'https://contentmarketinginstitute.com/'),
      tool('Docker', 'https://www.docker.com/'),
      tool('Kubernetes', 'https://kubernetes.io/'),
      tool('CI/CD', 'https://en.wikipedia.org/wiki/CI/CD'),
      tool('Linux', 'https://www.linux.org/'),
      tool('Nginx', 'https://nginx.org/'),
      tool('Cloudflare', 'https://www.cloudflare.com/'),
      tool('Git', 'https://git-scm.com/'),
      tool('Tailwind CSS', 'https://tailwindcss.com/'),
      tool('Bootstrap', 'https://getbootstrap.com/'),
      tool('JavaScript Libraries', 'https://developer.mozilla.org/en-US/docs/Web/JavaScript'),
    ],
  },
];

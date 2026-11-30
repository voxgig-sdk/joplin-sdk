<?php
declare(strict_types=1);

// Joplin SDK utility: make_fetch_def

require_once __DIR__ . '/../core/Result.php';
require_once __DIR__ . '/Media.php';

class JoplinMakeFetchDef
{
    public static function call(JoplinContext $ctx): array
    {
        $spec = $ctx->spec;
        if (!$spec) {
            return [null, $ctx->make_error('fetchdef_no_spec', 'Expected context spec property to be defined.')];
        }

        if (!$ctx->result) {
            $ctx->result = new JoplinResult([]);
        }
        $spec->step = 'prepare';

        [$url, $err] = ($ctx->utility->make_url)($ctx);
        if ($err) {
            return [null, $err];
        }

        $spec->url = $url;

        $fetchdef = ['url' => $url, 'method' => $spec->method, 'headers' => $spec->headers];
        if (null !== $ctx->ctrl->signal) {
            $fetchdef['signal'] = $ctx->ctrl->signal;
        }
        if ($spec->body !== null) {
            $fetchdef['body'] = JoplinMedia::requestBody($ctx->point, $spec->body);
        }

        return [$fetchdef, null];
    }
}

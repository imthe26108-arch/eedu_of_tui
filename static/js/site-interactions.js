(function () {
  function textOf(node) {
    return (node.textContent || '').replace(/\s+/g, ' ').trim().toLowerCase();
  }

  function getSearchCards() {
    return Array.prototype.slice.call(document.querySelectorAll(
      '.half-post-entry, .post-entry-1, .post-entry-2, .trend-entry, .layui-card'
    ));
  }

  function getStatus(form) {
    var status = form.parentNode.querySelector('.site-search-status');
    if (!status) {
      status = document.createElement('div');
      status.className = 'site-search-status';
      status.setAttribute('aria-live', 'polite');
      form.insertAdjacentElement('afterend', status);
    }
    return status;
  }

  function updateCards(keyword, cards) {
    var matched = 0;
    cards.forEach(function (card) {
      var visible = !keyword || textOf(card).indexOf(keyword) !== -1;
      card.classList.toggle('site-search-hidden', !visible);
      if (visible) {
        matched += 1;
      }
    });
    return matched;
  }

  document.addEventListener('DOMContentLoaded', function () {
    var pageName = window.location.pathname.split('/').pop() || 'index.html';
    Array.prototype.slice.call(document.querySelectorAll('.site-menu li')).forEach(function (item) {
      var link = item.querySelector('a[href]');
      if (!link) {
        return;
      }
      var href = link.getAttribute('href');
      var isCurrent = href === pageName || (pageName === '' && href === 'index.html');
      item.classList.toggle('active', isCurrent);
    });

    var forms = Array.prototype.slice.call(document.querySelectorAll('.search-form'));
    if (!forms.length) {
      return;
    }

    forms.forEach(function (form) {
      var input = form.querySelector('input');
      if (!input) {
        return;
      }

      input.type = 'search';
      input.setAttribute('aria-label', '关键字查询');

      form.addEventListener('submit', function (event) {
        event.preventDefault();
        var keyword = input.value.trim().toLowerCase();
        var cards = getSearchCards();
        var status = getStatus(form);

        if (!cards.length) {
          status.textContent = '当前页面没有可搜索的活动内容。';
          return;
        }

        var matched = updateCards(keyword, cards);
        if (!keyword) {
          status.textContent = '已显示全部活动内容。';
        } else if (matched) {
          status.textContent = '已筛选出 ' + matched + ' 条相关内容。';
        } else {
          status.textContent = '没有找到与“' + input.value.trim() + '”相关的内容。';
        }
      });

      input.addEventListener('input', function () {
        if (!input.value.trim()) {
          updateCards('', getSearchCards());
          var status = form.parentNode.querySelector('.site-search-status');
          if (status) {
            status.textContent = '';
          }
        }
      });
    });
  });
})();
